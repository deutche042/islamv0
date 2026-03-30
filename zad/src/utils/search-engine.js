/**
 * زاد المسلم - Search Engine
 * Comprehensive search for Quran, Hadith, and Adhkar
 * Uses Fuse.js for fuzzy search
 */

class SearchEngine {
    constructor() {
        this.quranIndex = [];
        this.hadithIndex = [];
        this.adhkarIndex = [];
        this.duaaIndex = [];
        this.initialized = false;
        
        // Fuse.js options for Arabic search
        this.fuseOptions = {
            includeScore: true,
            threshold: 0.4,
            ignoreLocation: true,
            minMatchCharLength: 2,
            keys: []
        };
    }
    
    /**
     * Initialize search indexes
     */
    async init() {
        if (this.initialized) return;
        
        console.log('[Search] Initializing search indexes...');
        
        // Wait for data to load
        await this.waitForData();
        
        // Build indexes
        await this.buildQuranIndex();
        await this.buildHadithIndex();
        await this.buildAdhkarIndex();
        await this.buildDuaaIndex();
        
        this.initialized = true;
        console.log('[Search] Search indexes ready');
    }
    
    /**
     * Wait for data to be loaded
     */
    async waitForData() {
        const maxWait = 5000;
        const interval = 100;
        let waited = 0;
        
        while (waited < maxWait) {
            if (window.QURAN_DATABASE && window.HADITH_DATA && window.ADHKAR_DATA) {
                return;
            }
            await new Promise(resolve => setTimeout(resolve, interval));
            waited += interval;
        }
        console.warn('[Search] Data loading timeout');
    }
    
    /**
     * Build Quran search index
     */
    async buildQuranIndex() {
        if (!window.QURAN_DATABASE) return;
        
        this.quranIndex = [];
        
        window.QURAN_DATABASE.forEach(surah => {
            surah.verses.forEach(verse => {
                this.quranIndex.push({
                    type: 'quran',
                    surahNumber: surah.number,
                    surahName: surah.name.ar,
                    surahNameEn: surah.name.en,
                    ayahNumber: verse.number,
                    text: verse.text.ar,
                    translation: verse.text.en,
                    juz: verse.juz,
                    page: verse.page,
                    displayText: `${verse.text.ar} (${surah.name.ar} ${verse.number})`
                });
            });
        });
        
        console.log(`[Search] Quran index built: ${this.quranIndex.length} verses`);
    }
    
    /**
     * Build Hadith search index
     */
    async buildHadithIndex() {
        if (!window.HADITH_DATA) return;
        
        this.hadithIndex = window.HADITH_DATA.map((hadith, index) => ({
            type: 'hadith',
            id: hadith.id || index,
            text: hadith.text,
            source: hadith.source,
            category: hadith.category || 'عام',
            displayText: `${hadith.text} - ${hadith.source}`
        }));
        
        console.log(`[Search] Hadith index built: ${this.hadithIndex.length} hadiths`);
    }
    
    /**
     * Build Adhkar search index
     */
    async buildAdhkarIndex() {
        if (!window.ADHKAR_DATA) return;
        
        this.adhkarIndex = [];
        
        Object.keys(window.ADHKAR_DATA).forEach(category => {
            const catData = window.ADHKAR_DATA[category];
            catData.items.forEach(item => {
                this.adhkarIndex.push({
                    type: 'adhkar',
                    category: catData.title,
                    text: item.text,
                    count: item.count,
                    source: item.source,
                    virtue: item.virtue,
                    displayText: `${item.text} (${catData.title})`
                });
            });
        });
        
        console.log(`[Search] Adhkar index built: ${this.adhkarIndex.length} adhkar`);
    }
    
    /**
     * Build Duaa search index
     */
    async buildDuaaIndex() {
        if (!window.DUAA_DATA) return;
        
        this.duaaIndex = [];
        
        Object.keys(window.DUAA_DATA).forEach(category => {
            const catData = window.DUAA_DATA[category];
            catData.items.forEach(item => {
                this.duaaIndex.push({
                    type: 'duaa',
                    category: catData.title,
                    text: item.text,
                    source: item.source,
                    category_type: item.category,
                    displayText: `${item.text} (${catData.title})`
                });
            });
        });
        
        console.log(`[Search] Duaa index built: ${this.duaaIndex.length} duas`);
    }
    
    /**
     * Search in all indexes
     * @param {string} query - Search query
     * @param {string} filter - Filter by type (quran, hadith, adhkar, duaa, all)
     * @returns {Promise<Object>} - Search results
     */
    async search(query, filter = 'all') {
        if (!this.initialized) {
            await this.init();
        }
        
        if (!query || query.trim().length < 2) {
            return {
                query: query,
                results: {
                    quran: [],
                    hadith: [],
                    adhkar: [],
                    duaa: []
                },
                total: 0
            };
        }
        
        const results = {
            quran: filter === 'all' || filter === 'quran' ? this.searchInIndex(query, this.quranIndex, ['text', 'translation', 'surahName']) : [],
            hadith: filter === 'all' || filter === 'hadith' ? this.searchInIndex(query, this.hadithIndex, ['text', 'source', 'category']) : [],
            adhkar: filter === 'all' || filter === 'adhkar' ? this.searchInIndex(query, this.adhkarIndex, ['text', 'virtue', 'category']) : [],
            duaa: filter === 'all' || filter === 'duaa' ? this.searchInIndex(query, this.duaaIndex, ['text', 'source', 'category']) : []
        };
        
        const total = results.quran.length + results.hadith.length + results.adhkar.length + results.duaa.length;
        
        // Save to search history
        if (total > 0) {
            this.saveToHistory(query, total);
        }
        
        return {
            query: query,
            results: results,
            total: total
        };
    }
    
    /**
     * Search in a specific index using Fuse.js
     */
    searchInIndex(query, index, keys) {
        if (!index || index.length === 0) return [];
        
        const fuse = new Fuse(index, {
            ...this.fuseOptions,
            keys: keys
        });
        
        const results = fuse.search(query);
        
        // Return top 20 results with highlighting
        return results.slice(0, 20).map(result => ({
            ...result.item,
            score: result.score,
            matchedText: this.highlightMatch(query, result.item.text)
        }));
    }
    
    /**
     * Highlight matched text
     */
    highlightMatch(query, text) {
        if (!text) return '';
        
        const words = query.split(/\s+/);
        let highlighted = text;
        
        words.forEach(word => {
            if (word.length >= 2) {
                const regex = new RegExp(`(${word})`, 'gi');
                highlighted = highlighted.replace(regex, '<mark>$1</mark>');
            }
        });
        
        return highlighted;
    }
    
    /**
     * Save search to history
     */
    saveToHistory(query, resultCount) {
        const history = this.getHistory();
        
        // Add to beginning
        history.unshift({
            query: query,
            count: resultCount,
            timestamp: Date.now()
        });
        
        // Keep only last 10 searches
        history.splice(10);
        
        localStorage.setItem('zm_search_history', JSON.stringify(history));
    }
    
    /**
     * Get search history
     */
    getHistory() {
        try {
            return JSON.parse(localStorage.getItem('zm_search_history')) || [];
        } catch (e) {
            return [];
        }
    }
    
    /**
     * Clear search history
     */
    clearHistory() {
        localStorage.removeItem('zm_search_history');
    }
    
    /**
     * Get recent searches
     */
    getRecentSearches(limit = 5) {
        return this.getHistory().slice(0, limit);
    }
}

// Create global search engine instance
window.SearchEngine = new SearchEngine();

// Helper function for easy searching
async function searchApp(query, filter = 'all') {
    return await window.SearchEngine.search(query, filter);
}
