// 旅游目的地数据
const destinations = [
    {
        id: 1,
        name: "巴黎浪漫之旅",
        location: "法国巴黎",
        description: "探索浪漫之都，参观埃菲尔铁塔、卢浮宫和香榭丽舍大街。",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
        price: 6800,
        duration: 5,
        type: "city",
        budget: "medium",
        tags: ["城市观光", "文化", "浪漫"]
    },
    {
        id: 2,
        name: "巴厘岛海滩度假",
        location: "印度尼西亚巴厘岛",
        description: "在美丽的海滩上放松身心，享受阳光、沙滩和清澈的海水。",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
        price: 5500,
        duration: 7,
        type: "beach",
        budget: "medium",
        tags: ["海滩", "放松", "热带"]
    },
    {
        id: 3,
        name: "东京都市探索",
        location: "日本东京",
        description: "体验现代与传统交融的东京，参观浅草寺、涩谷和东京塔。",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf",
        price: 7200,
        duration: 6,
        type: "city",
        budget: "medium",
        tags: ["城市观光", "美食", "购物"]
    },
    {
        id: 4,
        name: "瑞士阿尔卑斯山徒步",
        location: "瑞士因特拉肯",
        description: "在阿尔卑斯山进行令人振奋的徒步旅行，欣赏壮丽的山景。",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        price: 9200,
        duration: 8,
        type: "mountain",
        budget: "high",
        tags: ["登山", "自然", "冒险"]
    },
    {
        id: 5,
        name: "马尔代夫豪华水上屋",
        location: "马尔代夫",
        description: "入住豪华水上别墅，享受私人海滩和世界一流的潜水体验。",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8",
        price: 12500,
        duration: 7,
        type: "beach",
        budget: "high",
        tags: ["豪华", "海滩", "潜水"]
    },
    {
        id: 6,
        name: "西安历史文化之旅",
        location: "中国西安",
        description: "探索中国古代文明，参观兵马俑、古城墙和大雁塔。",
        image: "https://images.unsplash.com/photo-1547981609-4b6bf67b7d46",
        price: 3200,
        duration: 4,
        type: "cultural",
        budget: "low",
        tags: ["文化", "历史", "古迹"]
    },
    {
        id: 7,
        name: "纽约都市体验",
        location: "美国纽约",
        description: "感受不夜城的魅力，参观自由女神像、时代广场和中央公园。",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9",
        price: 10500,
        duration: 7,
        type: "city",
        budget: "high",
        tags: ["城市观光", "购物", "美食"]
    },
    {
        id: 8,
        name: "泰国清迈文化体验",
        location: "泰国清迈",
        description: "体验泰国北部文化，参观寺庙、夜市和参加烹饪课程。",
        image: "https://images.unsplash.com/photo-1552465011-b4e30bf7349d",
        price: 3800,
        duration: 5,
        type: "cultural",
        budget: "low",
        tags: ["文化", "美食", "寺庙"]
    }
];

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 显示所有目的地
    displayDestinations(destinations);
    
    // 搜索按钮事件
    document.getElementById('search-btn').addEventListener('click', performSearch);
    
    // 热门标签事件
    document.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('click', function() {
            const destination = this.getAttribute('data-destination');
            document.getElementById('destination').value = destination;
            performSearch();
        });
    });
    
    // 输入框回车搜索
    document.getElementById('destination').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
});

// 执行搜索
function performSearch() {
    const destinationInput = document.getElementById('destination').value.toLowerCase();
    const budgetFilter = document.getElementById('budget').value;
    const durationFilter = document.getElementById('duration').value;
    const typeFilter = document.getElementById('type').value;
    
    // 显示加载状态
    const loadingElement = document.getElementById('loading');
    loadingElement.style.display = 'block';
    
    // 模拟网络延迟
    setTimeout(() => {
        // 过滤目的地
        const filteredDestinations = destinations.filter(destination => {
            // 按目的地名称过滤
            const matchesDestination = destinationInput === '' || 
                destination.name.toLowerCase().includes(destinationInput) || 
                destination.location.toLowerCase().includes(destinationInput);
            
            // 按预算过滤
            const matchesBudget = budgetFilter === '' || destination.budget === budgetFilter;
            
            // 按时长过滤
            let matchesDuration = true;
            if (durationFilter === 'short') {
                matchesDuration = destination.duration <= 3;
            } else if (durationFilter === 'medium') {
                matchesDuration = destination.duration >= 4 && destination.duration <= 7;
            } else if (durationFilter === 'long') {
                matchesDuration = destination.duration >= 8;
            }
            
            // 按类型过滤
            const matchesType = typeFilter === '' || destination.type === typeFilter;
            
            return matchesDestination && matchesBudget && matchesDuration && matchesType;
        });
        
        // 显示过滤后的结果
        displayDestinations(filteredDestinations);
        
        // 隐藏加载状态
        loadingElement.style.display = 'none';
        
        // 如果没有结果，显示消息
        if (filteredDestinations.length === 0) {
            const resultsContainer = document.getElementById('results-container');
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search" style="font-size: 4rem; color: #ccc; margin-bottom: 20px;"></i>
                    <h3>未找到匹配的旅行方案</h3>
                    <p>尝试调整搜索条件或浏览我们的推荐目的地</p>
                </div>
            `;
        }
    }, 800);
}

// 显示目的地卡片
function displayDestinations(destinationsArray) {
    const resultsContainer = document.getElementById('results-container');
    
    // 清空当前结果
    resultsContainer.innerHTML = '';
    
    // 如果没有目的地，显示提示
    if (destinationsArray.length === 0) {
        resultsContainer.innerHTML = '<p class="no-results">没有找到匹配的目的地。</p>';
        return;
    }
    
    // 为每个目的地创建卡片
    destinationsArray.forEach(destination => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        
        // 根据预算确定价格显示颜色
        let priceColor = '#0984e3'; // 默认蓝色
        if (destination.budget === 'low') priceColor = '#00b894';
        if (destination.budget === 'high') priceColor = '#e17055';
        
        // 创建标签HTML
        const tagsHTML = destination.tags.map(tag => 
            `<span class="destination-tag">${tag}</span>`
        ).join('');
        
        card.innerHTML = `
            <div class="card-image">
                <img src="${destination.image}" alt="${destination.name}" loading="lazy">
            </div>
            <div class="card-content">
                <h3>${destination.name}</h3>
                <p><i class="fas fa-map-marker-alt" style="margin-right: 5px;"></i>${destination.location}</p>
                <p>${destination.description}</p>
                
                <div class="destination-meta">
                    <div class="price" style="color: ${priceColor}">¥${destination.price.toLocaleString()}</div>
                    <div class="duration">${destination.duration} 天</div>
                </div>
                
                <div class="destination-tags">
                    ${tagsHTML}
                </div>
                
                <a href="#" class="view-details" data-id="${destination.id}">
                    <i class="fas fa-info-circle"></i> 查看详情
                </a>
            </div>
        `;
        
        resultsContainer.appendChild(card);
    });
    
    // 添加查看详情事件
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const id = parseInt(this.getAttribute('data-id'));
            viewDestinationDetails(id);
        });
    });
}

// 查看目的地详情
function viewDestinationDetails(id) {
    const destination = destinations.find(d => d.id === id);
    if (destination) {
        alert(`目的地详情:\n\n名称: ${destination.name}\n位置: ${destination.location}\n描述: ${destination.description}\n价格: ¥${destination.price.toLocaleString()}\n时长: ${destination.duration}天\n类型: ${getTypeName(destination.type)}\n预算等级: ${getBudgetName(destination.budget)}`);
    }
}

// 获取类型名称
function getTypeName(type) {
    const typeNames = {
        'beach': '海滩度假',
        'mountain': '登山徒步',
        'city': '城市观光',
        'cultural': '文化探索'
    };
    return typeNames[type] || type;
}

// 获取预算名称
function getBudgetName(budget) {
    const budgetNames = {
        'low': '经济型',
        'medium': '中等',
        'high': '豪华'
    };
    return budgetNames[budget] || budget;
}