// ===== 静态数据备份区 =====
const mockBooks = [
    { id: 2, title: "阴缘结", author: "桑鲤", category: "古风", tags: ["GL"], status: "已看完", rating: 5, note: "强烈推荐！" },
    { id: 3, title: "若相离", author: "晓梦霜天", category: "古风", tags: ["GL"], status: "已看完", rating: 5, note: "好看" },
    { id: 4, title: "以下克上", author: "桑鲤", category: "古风", tags: ["GL"], status: "追连载", rating: 5, note: "好看！" },
    { id: 5, title: "查无此人", author: "桑鲤", category: "现代", tags: ["GL"], status: "已看完", rating: 4, note: "有点不对胃口，但是悬念什么的都挺好看的" },
    { id: 6, title: "女寝大逃亡", author: "火茶", category: "无限流", tags: [], status: "已看完", rating: 5, note: "" },
    { id: 8, title: "让我寄生一下怎么了", author: "别山去", category: "其它", tags: ["无CP", "全女"], status: "已看完", rating: 5, note: "" },
    { id: 9, title: "她怒", author: "今又雨", category: "现代", tags: ["悬疑", "无CP", "校园"], status: "已看完", rating: 5, note: "" },
    { id: 10, title: "今天也要努力打卡", author: "火茶", category: "无限流", tags: [], status: "已看完", rating: 4, note: "" },
    { id: 11, title: "诡仙", author: "天在水", category: "玄幻", tags: ["GL", "群像", "仙侠"], status: "已看完", rating: 5, note: "" },
    { id: 12, title: "鬼医煞", author: "桑鲤", category: "古风", tags: ["GL", "武侠"], status: "已看完", rating: 4, note: "" },
    { id: 13, title: "她属于我", author: "妲婴", category: "现代", tags: ["GL", "先婚后爱"], status: "已看完", rating: 5, note: "" },
    { id: 14, title: "全甜暗恋", author: "摇叁", category: "现代", tags: ["GL"], status: "已看完", rating: 5, note: "" },
    { id: 15, title: "跟着道侣有饭吃[重生]", author: "秦朝雾", category: "玄幻", tags: ["GL"], status: "已看完", rating: 5, note: "情感张力绝了！" },
    { id: 16, title: "灵祭", author: "桑鲤", category: "玄幻", tags: ["GL", "仙侠", "群像"], status: "已看完", rating: 5, note: "" },
    { id: 17, title: "春如旧", author: "若花辞树", category: "古风", tags: ["GL"], status: "已看完", rating: 5, note: "" },
    { id: 18, title: "玉魄", author: "桑鲤", category: "古风", tags: ["GL", "短篇"], status: "已看完", rating: 5, note: "" },
    { id: 19, title: "她的触手", author: "柒殇祭", category: "现代", tags: ["GL", "克苏鲁"], status: "已看完", rating: 5, note: "" },
    { id: 20, title: "我在废土合成万物", author: "龙柒", category: "其它", tags: ["废土", "无CP", "幻想未来"], status: "已看完", rating: 4, note: "" },
    { id: 21, title: "芙蓉娇", author: "桑鲤", category: "古风", tags: ["GL", "武侠"], status: "已看完", rating: 5, note: "鬼医煞姊妹篇" },
    { id: 22, title: "问棺", author: "七小皇叔", category: "古风", tags: ["GL", "民国"], status: "已看完", rating: 5, note: "" },
    { id: 23, title: "刺墓", author: "肥宅快乐兽", category: "古风", tags: ["GL", "盗墓"], status: "已看完", rating: 5, note: "好刀——꒦ິ^꒦ິ" },
    { id: 24, title: "刺墓之归墟", author: "肥宅快乐兽", category: "古风", tags: ["GL", "盗墓"], status: "已看完", rating: 5, note: "这个也刀……꒦ິ^꒦ິ" },
    { id: 25, title: "弃仙", author: "沐枫轻年", category: "玄幻", tags: ["GL", "修仙", "师徒"], status: "已看完", rating: 5, note: "" },
    { id: 26, title: "告白初冬时的你", author: "沐枫轻年", category: "现代", tags: ["GL"], status: "已看完", rating: 5, note: "" },
    { id: 27, title: "桃李不言", author: "一盏夜灯", category: "现代", tags: ["GL", "成长"], status: "已看完", rating: 5, note: "" },
    { id: 28, title: "谢相", author: "若花辞树", category: "古风", tags: ["GL", "权谋"], status: "已看完", rating: 5, note: "" },
    { id: 29, title: "桃花曲", author: "若花辞树", category: "古风", tags: ["GL"], status: "已看完", rating: 4, note: "" },
    { id: 30, title: "我要吃饱", author: "别山去", category: "其它", tags: ["无CP"], status: "在看", rating: 5, note: "" },
    { id: 31, title: "卿本佳人，奈何做贼？", author: "桑鲤", category: "古风", tags: ["GL", "武侠", "群像"], status: "已看完", rating: 5, note: "" },
    { id: 32, title: "晚星", author: "桑鲤", category: "现代", tags: ["GL", "青春"], status: "已看完", rating: 5, note: "" },
    { id: 33, title: "长凤倾颜", author: "桑鲤", category: "古风", tags: ["GL"], status: "已看完", rating: 5, note: "" },
    { id: 34, title: "裙子海", author: "不肯蓝", category: "现代", tags: ["GL", "第一人称"], status: "已看完", rating: 4, note: "那一星给BE……呜呜" },
    { id: 35, title: "蚊香牌女主", author: "苍翼之狼", category: "快穿", tags: ["GL"], status: "已看完", rating: 3, note: "" },
    { id: 36, title: "重生之躲不掉的孽缘", author: "笔墨迹象", category: "古风", tags: ["GL"], status: "已看完", rating: 4, note: "" },
    { id: 37, title: "当我抛弃主角后", author: "柒殇祭", category: "快穿", tags: ["GL"], status: "在看", rating: 4, note: "第一世界真的绝了……这一星给攻受太分明/快穿" },
    { id: 38, title: "师姐好像要灭世", author: "无聊到底", category: "玄幻", tags: ["GL"], status: "在看", rating: 5, note: "书和评论区氛围都好好，好温馨！我要住在这本书里！！" },
    { id: 39, title: "正道天骄陨落后", author: "天在水", category: "玄幻", tags: ["GL", "群像", "仙侠"], status: "追连载", rating: 5, note: "等待开坑……好喜欢前作《诡仙》，好喜欢这个群像！所以非常期待！" }
];

// 全局变量记录当前筛选
let filterFolder = 'all';
let filterCategory = 'all';
let searchKeyword = '';

document.addEventListener('DOMContentLoaded', () => {

    // ===== Tab 切换逻辑 =====
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    const tabConfig = {
        'tab-me': { title: '关于我', sub: 'PROFILE', quote: '「语言是社会文化的镜子。」' },
        'tab-hobbies': { title: '喜好', sub: 'PREFERENCES', quote: '「收集一些微小的快乐。」' },
        'tab-showcase': { title: '书架', sub: 'SHELF', quote: '「书中自有黄金屋。」' }
    };

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            
            const targetId = btn.dataset.target;
            document.getElementById(targetId).classList.add('active');
            
            const config = tabConfig[targetId];
            if(config) {
                document.getElementById('top-bar-title').textContent = config.title;
                document.getElementById('top-bar-subtitle').textContent = config.sub;
                document.getElementById('top-bar-quote').textContent = config.quote;
            }
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            if(targetId === 'tab-showcase') {
                loadBooks();
            }
        });
    });

    // ===== 渲染书架 =====
    function loadBooks() {
        const container = document.getElementById('book-list-container');
        
        try {
            const books = mockBooks;
            
            if (!books || books.length === 0) {
                container.innerHTML = '<div class="card"><p>书架还是空的。</p></div>';
                return;
            }

            // 1. 自动归类
            const processedBooks = books.map(book => {
                let folder = '云中书';
                if (book.status === '已看完') {
                    folder = book.rating === 5 ? '朱砂册' : '清简集';
                }
                return { ...book, folder };
            });

            // 2. 筛选与搜索
            const filteredBooks = processedBooks.filter(book => {
                const matchFolder = filterFolder === 'all' || book.folder === filterFolder;
                const matchCategory = filterCategory === 'all' || book.category === filterCategory;
                
                // 搜索逻辑：涵盖作品、作者、分类、标签
                let matchSearch = true;
                if (searchKeyword.trim() !== '') {
                    const kw = searchKeyword.toLowerCase().trim();
                    const titleMatch = book.title.toLowerCase().includes(kw);
                    const authorMatch = book.author && book.author.toLowerCase().includes(kw);
                    const categoryMatch = book.category && book.category.toLowerCase().includes(kw);
                    const tagMatch = book.tags && book.tags.some(tag => tag.toLowerCase().includes(kw));
                    
                    matchSearch = titleMatch || authorMatch || categoryMatch || tagMatch;
                }

                return matchFolder && matchCategory && matchSearch;
            });

            if (filteredBooks.length === 0) {
                container.innerHTML = '<div class="card"><p style="text-align: center; color: var(--color-text-muted); padding: 1rem;">没有符合条件的书籍。</p></div>';
                return;
            }

            // 3. 按“收藏夹”分组渲染
            let html = '';
            const folders = ['云中书', '朱砂册', '清简集'];
            
            folders.forEach(folderName => {
                const folderBooks = filteredBooks.filter(b => b.folder === folderName);
                if (folderBooks.length === 0) return;

                let icon = '☁️';
                let colorClass = 'folder-yun';
                if (folderName === '朱砂册') { icon = '❤️'; colorClass = 'folder-zhu'; }
                if (folderName === '清简集') { icon = '📖'; colorClass = 'folder-qing'; }

                html += `
                    <div class="folder-section">
                        <div class="folder-header ${colorClass}">
                            <span>${icon} ${folderName}</span>
                            <span class="folder-count">${folderBooks.length} 本</span>
                        </div>
                        <div class="card" style="padding: 0.5rem 1rem;">
                            <div class="book-list">
                `;

                folderBooks.forEach((book, index) => {
                    const stars = '★'.repeat(book.rating || 0) + '☆'.repeat(5 - (book.rating || 0));
                    
                    let tagsHtml = '';
                    if (book.tags && book.tags.length > 0) {
                        tagsHtml = book.tags.map(t => `<span class="mini-tag">${t}</span>`).join('');
                    }

                    html += `
                        <div class="book-item book-item-clickable" onclick="showBookDetail(${book.id})">
                            <div class="book-main-row">
                                <div class="book-info-left">
                                    <span class="book-title">《${book.title}》</span>
                                    ${book.author ? `<span class="book-author">${book.author}</span>` : ''}
                                </div>
                                
                                <div class="book-info-right">
                                    <div class="book-tags-top">
                                        <span class="tag cat-tag">${book.category || '未分类'}</span>
                                        ${tagsHtml}
                                    </div>
                                    <div class="book-rating-bottom">
                                        <span class="rating">${stars}</span>
                                    </div>
                                </div>
                            </div>
                        </div>`;
                });

                html += `
                            </div>
                        </div>
                    </div>
                `;
            });

            container.innerHTML = html;
            
        } catch (e) {
            container.innerHTML = `<div class="card"><p style="color:red;">加载失败: ${e.message}</p></div>`;
        }
    }

    // ===== 书籍详情弹窗逻辑 =====
    const detailModal = document.getElementById('book-detail-modal');
    let currentBookId = null;

    window.showBookDetail = (id) => {
        const book = mockBooks.find(b => b.id === id);
        if (!book) return;
        
        currentBookId = book.id;

        document.getElementById('detail-title').textContent = `《${book.title}》`;
        document.getElementById('detail-author').textContent = book.author || '未知';
        document.getElementById('detail-category').textContent = book.category || '未分类';
        document.getElementById('detail-status').textContent = book.status || '待看';
        
        const stars = '★'.repeat(book.rating || 0) + '☆'.repeat(5 - (book.rating || 0));
        document.getElementById('detail-rating').textContent = stars;
        
        const tagsBox = document.getElementById('detail-tags');
        if (book.tags && book.tags.length > 0) {
            tagsBox.innerHTML = book.tags.map(t => `<span class="mini-tag" style="font-size:0.75rem; padding:0.1rem 0.5rem;">${t}</span>`).join('');
        } else {
            tagsBox.innerHTML = '<span style="color:var(--color-text-muted); font-size:0.8rem;">无标签</span>';
        }

        document.getElementById('detail-note').textContent = book.note || '暂无备注...';

        detailModal.classList.add('active');
    };

    document.getElementById('detail-close').addEventListener('click', () => {
        detailModal.classList.remove('active');
    });

    // ===== 筛选与搜索事件绑定 =====
    const folderSelect = document.getElementById('filter-folder');
    const categorySelect = document.getElementById('filter-category');
    const searchInput = document.getElementById('search-input');

    // 初始化下拉框的默认文字
    folderSelect.options[0].text = '收藏夹：全部';
    categorySelect.options[0].text = '分类：全部';

    folderSelect.addEventListener('change', (e) => {
        filterFolder = e.target.value;
        // 动态修改下拉框显示的文本
        e.target.options[0].text = filterFolder === 'all' ? '收藏夹：全部' : '收藏夹：全部'; 
        // 如果是被选中的选项，按钮上显示的文字由浏览器自动处理（即显示选项文本）。
        // 我们只需要确保选项本身的文字干净，所以我在 HTML 里去掉了前缀。
        // 为了保持视觉统一，如果用户选回“全部”，我们仍然显示“收藏夹：全部”。
        if (e.target.value === 'all') {
            e.target.options[0].text = '收藏夹：全部';
        }
        loadBooks();
    });
    
    categorySelect.addEventListener('change', (e) => {
        filterCategory = e.target.value;
        if (e.target.value === 'all') {
            e.target.options[0].text = '分类：全部';
        }
        loadBooks();
    });

    // 搜索框输入防抖
    let searchTimer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            searchKeyword = e.target.value;
            loadBooks();
        }, 300); // 300ms 延迟，避免频繁触发渲染
    });

    // 启动加载
    loadBooks();
});