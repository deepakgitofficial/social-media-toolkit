// Tool Navigation
document.addEventListener('DOMContentLoaded', function() {
    initializeTools();
    initializeThumbnailResizer();
    initializeCaptionGenerator();
    initializeHashtagGenerator();
    initializeYouTubeTagGenerator();
    initializeFacebookFormatter();
    initializeReelTitleGenerator();
    initializeAspectRatioConverter();
    initializeBioLinkGenerator();
});

function initializeTools() {
    const toolButtons = document.querySelectorAll('.tool-btn');
    const toolContainers = document.querySelectorAll('.tool-container');
    
    toolButtons.forEach(button => {
        button.addEventListener('click', () => {
            const toolId = button.getAttribute('data-tool');
            
            // Update active button
            toolButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update active container
            toolContainers.forEach(container => container.classList.remove('active'));
            document.getElementById(toolId).classList.add('active');
        });
    });
}

// 1. YouTube Thumbnail Resizer
function initializeThumbnailResizer() {
    const uploadArea = document.getElementById('thumbnail-upload');
    const fileInput = document.getElementById('thumbnail-input');
    const canvas = document.getElementById('thumbnail-canvas');
    const ctx = canvas.getContext('2d');
    const previewArea = document.getElementById('thumbnail-preview');
    const previewImg = document.getElementById('thumbnail-preview-img');
    const downloadBtn = document.getElementById('download-thumbnail');
    
    uploadArea.addEventListener('click', () => fileInput.click());
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#667eea';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#e5e7eb';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#e5e7eb';
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handleImageUpload(file);
        }
    });
    
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleImageUpload(file);
        }
    });
    
    function handleImageUpload(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                // Store original dimensions
                document.getElementById('original-dims').textContent = `${img.width}x${img.height}`;
                
                // Resize to YouTube thumbnail size (1280x720)
                canvas.width = 1280;
                canvas.height = 720;
                
                // Calculate scaling to cover the entire canvas
                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const scaledWidth = img.width * scale;
                const scaledHeight = img.height * scale;
                const x = (canvas.width - scaledWidth) / 2;
                const y = (canvas.height - scaledHeight) / 2;
                
                // Draw image
                ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
                
                // Show preview
                previewImg.src = canvas.toDataURL('image/jpeg', 0.9);
                previewArea.style.display = 'block';
                uploadArea.style.display = 'none';
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
    
    downloadBtn.addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = 'youtube-thumbnail.jpg';
        link.href = canvas.toDataURL('image/jpeg', 0.9);
        link.click();
    });
}

// 2. Instagram Caption Generator
function initializeCaptionGenerator() {
    const generateBtn = document.getElementById('generate-caption');
    const output = document.getElementById('caption-output');
    const resultsDiv = document.getElementById('caption-results');
    const copyBtn = document.getElementById('copy-caption');
    
    generateBtn.addEventListener('click', () => {
        const topic = document.getElementById('caption-topic').value;
        const tone = document.getElementById('caption-tone').value;
        const includeEmojis = document.getElementById('caption-emojis').checked;
        
        if (!topic) {
            alert('Please enter a topic for your post');
            return;
        }
        
        const captions = generateCaptions(topic, tone, includeEmojis);
        resultsDiv.textContent = captions;
        output.style.display = 'block';
    });
    
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(resultsDiv.textContent);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => copyBtn.textContent = 'Copy', 2000);
    });
}

function generateCaptions(topic, tone, includeEmojis) {
    const emojis = {
        casual: ['✨', '💫', '🌟', '💕', '🎉', '🌈'],
        professional: ['💼', '📊', '🎯', '✅', '🚀', '💡'],
        humorous: ['😂', '🤣', '😅', '🎭', '😜', '🤪'],
        inspirational: ['🌟', '✨', '💪', '🙌', '🎯', '🌈'],
        promotional: ['🔥', '💥', '⚡', '🎁', '🛍️', '💯']
    };
    
    const emoji = includeEmojis ? emojis[tone][Math.floor(Math.random() * emojis[tone].length)] : '';
    
    let caption = '';
    
    if (tone === 'casual') {
        caption = `${emoji} Just had to share this ${topic} moment with you all! \n\nIt's the little things that make life special, right? This really made my day and I hope it brings a smile to yours too. ${emoji}\n\nWhat's something that made YOU smile today? Drop it in the comments! 👇\n\n#${topic.replace(/\s+/g, '')} #Daily #LifeStyle #GoodVibes`;
    } else if (tone === 'professional') {
        caption = `${emoji} ${topic.charAt(0).toUpperCase() + topic.slice(1)}: Key Insights\n\nIn today's fast-paced world, understanding ${topic} is crucial. Here's what you need to know:\n\n✓ Quality matters\n✓ Consistency is key\n✓ Innovation drives success\n\nReady to take the next step? Let's connect and discuss how we can achieve more together.\n\n#${topic.replace(/\s+/g, '')} #Professional #Business #Growth`;
    } else if (tone === 'humorous') {
        caption = `${emoji} Me vs ${topic}: A Love Story\n\nSpoiler alert: ${topic} won (again)\n\nBut honestly, can you blame me? This is too good to resist! 😅\n\nWho else is obsessed? Tag someone who gets it! 👇\n\n#${topic.replace(/\s+/g, '')} #Relatable #Funny #Mood`;
    } else if (tone === 'inspirational') {
        caption = `${emoji} Your daily reminder:\n\n${topic.charAt(0).toUpperCase() + topic.slice(1)} isn't just about the destination—it's about the journey. Every step you take, no matter how small, is progress.\n\nKeep going. Keep believing. Keep growing. 💪\n\nYou've got this! ${emoji}\n\n#${topic.replace(/\s+/g, '')} #Motivation #Inspiration #KeepGoing`;
    } else if (tone === 'promotional') {
        caption = `${emoji} EXCITING NEWS! ${emoji}\n\nOur ${topic} is here and it's AMAZING! This is what you've been waiting for.\n\n🎯 Premium quality\n🎯 Unbeatable value\n🎯 Limited time offer\n\nDon't miss out! Tap the link in bio to get yours now! 🔗\n\n#${topic.replace(/\s+/g, '')} #Sale #LimitedOffer #ShopNow`;
    }
    
    return caption;
}

// 3. Hashtag Generator
function initializeHashtagGenerator() {
    const generateBtn = document.getElementById('generate-hashtags');
    const output = document.getElementById('hashtag-output');
    const resultsDiv = document.getElementById('hashtag-results');
    const copyBtn = document.getElementById('copy-hashtags');
    const countSlider = document.getElementById('hashtag-count');
    const countValue = document.getElementById('hashtag-count-value');
    
    countSlider.addEventListener('input', () => {
        countValue.textContent = countSlider.value;
    });
    
    generateBtn.addEventListener('click', () => {
        const topic = document.getElementById('hashtag-topic').value;
        const platform = document.getElementById('hashtag-platform').value;
        const count = parseInt(countSlider.value);
        
        if (!topic) {
            alert('Please enter a topic');
            return;
        }
        
        const hashtags = generateHashtags(topic, platform, count);
        resultsDiv.innerHTML = hashtags.map(tag => 
            `<span class="hashtag-tag">${tag}</span>`
        ).join('');
        output.style.display = 'block';
    });
    
    copyBtn.addEventListener('click', () => {
        const tags = Array.from(resultsDiv.querySelectorAll('.hashtag-tag'))
            .map(tag => tag.textContent)
            .join(' ');
        navigator.clipboard.writeText(tags);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => copyBtn.textContent = 'Copy All', 2000);
    });
}

function generateHashtags(topic, platform, count) {
    const baseHashtags = [
        `#${topic.replace(/\s+/g, '')}`,
        `#${topic.replace(/\s+/g, '')}Love`,
        `#${topic.replace(/\s+/g, '')}Life`,
        `#Amazing${topic.replace(/\s+/g, '')}`,
        `#${topic.replace(/\s+/g, '')}Vibes`,
        `#${topic.replace(/\s+/g, '')}Inspiration`,
        `#${topic.replace(/\s+/g, '')}Goals`,
        `#${topic.replace(/\s+/g, '')}Addict`,
        `#${topic.replace(/\s+/g, '')}Obsessed`,
        `#Daily${topic.replace(/\s+/g, '')}`,
    ];
    
    const platformSpecific = {
        instagram: ['#InstaGood', '#InstaDaily', '#PhotoOfTheDay', '#InstagRam', '#InstaLove'],
        twitter: ['#Trending', '#Viral', '#TwitterTips', '#Thread', '#Hot'],
        tiktok: ['#ForYou', '#FYP', '#Viral', '#TikTokTrend', '#Trending'],
        linkedin: ['#Professional', '#Career', '#Business', '#Leadership', '#Success']
    };
    
    const generic = [
        '#Love', '#Instagood', '#Beautiful', '#Happy', '#Fun',
        '#Smile', '#Style', '#Amazing', '#Best', '#Life',
        '#Cool', '#Awesome', '#Nice', '#Good', '#Perfect'
    ];
    
    const all = [...baseHashtags, ...platformSpecific[platform], ...generic];
    const unique = [...new Set(all)];
    
    return unique.slice(0, count);
}

// 4. YouTube Tag Generator
function initializeYouTubeTagGenerator() {
    const generateBtn = document.getElementById('generate-tags');
    const output = document.getElementById('tag-output');
    const resultsDiv = document.getElementById('tag-results');
    const copyBtn = document.getElementById('copy-tags');
    
    generateBtn.addEventListener('click', () => {
        const title = document.getElementById('tag-title').value;
        const description = document.getElementById('tag-description').value;
        const category = document.getElementById('tag-category').value;
        
        if (!title) {
            alert('Please enter a video title');
            return;
        }
        
        const tags = generateYouTubeTags(title, description, category);
        resultsDiv.textContent = tags.join(', ');
        output.style.display = 'block';
    });
    
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(resultsDiv.textContent);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => copyBtn.textContent = 'Copy All', 2000);
    });
}

function generateYouTubeTags(title, description, category) {
    const titleWords = title.toLowerCase().split(' ').filter(word => word.length > 3);
    const descWords = description ? description.toLowerCase().split(' ').filter(word => word.length > 3).slice(0, 5) : [];
    
    const categoryTags = {
        gaming: ['gaming', 'gameplay', 'game', 'gamer', 'playthrough', 'walkthrough', 'let\'s play'],
        education: ['tutorial', 'how to', 'learn', 'education', 'guide', 'tips', 'explained'],
        entertainment: ['entertainment', 'funny', 'comedy', 'fun', 'viral', 'trending'],
        howto: ['how to', 'tutorial', 'diy', 'guide', 'step by step', 'tips', 'tricks'],
        music: ['music', 'song', 'official', 'audio', 'lyrics', 'cover', 'remix'],
        tech: ['tech', 'technology', 'review', 'unboxing', 'gadget', 'device', 'tutorial'],
        sports: ['sports', 'highlights', 'game', 'match', 'best moments', 'compilation'],
        vlog: ['vlog', 'daily vlog', 'lifestyle', 'day in the life', 'behind the scenes', 'personal']
    };
    
    const generic = ['2026', 'new', 'best', 'top', 'latest'];
    
    const tags = [
        ...titleWords.slice(0, 3),
        ...descWords,
        ...categoryTags[category],
        ...generic
    ];
    
    return [...new Set(tags)].slice(0, 20);
}

// 5. Facebook Post Formatter
function initializeFacebookFormatter() {
    const formatBtn = document.getElementById('format-fb-post');
    const output = document.getElementById('fb-output');
    const resultsDiv = document.getElementById('fb-results');
    const copyBtn = document.getElementById('copy-fb-post');
    
    formatBtn.addEventListener('click', () => {
        const content = document.getElementById('fb-content').value;
        const addSpacing = document.getElementById('fb-add-spacing').checked;
        const addEmojis = document.getElementById('fb-add-emojis').checked;
        const addCTA = document.getElementById('fb-add-cta').checked;
        
        if (!content) {
            alert('Please enter your post content');
            return;
        }
        
        const formatted = formatFacebookPost(content, addSpacing, addEmojis, addCTA);
        resultsDiv.textContent = formatted;
        output.style.display = 'block';
    });
    
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(resultsDiv.textContent);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => copyBtn.textContent = 'Copy', 2000);
    });
}

function formatFacebookPost(content, addSpacing, addEmojis, addCTA) {
    let formatted = content;
    
    if (addSpacing) {
        // Add extra line breaks between paragraphs
        formatted = formatted.split('\n').map(line => line.trim()).filter(line => line).join('\n\n');
    }
    
    if (addEmojis) {
        const emojis = ['✨', '💫', '🎯', '💡', '🌟'];
        const lines = formatted.split('\n\n');
        formatted = lines.map((line, index) => {
            if (index > 0 && line.length > 20) {
                return `${emojis[index % emojis.length]} ${line}`;
            }
            return line;
        }).join('\n\n');
    }
    
    if (addCTA) {
        formatted += '\n\n👉 What do you think? Share your thoughts in the comments below!\n\n📢 Tag someone who needs to see this!';
    }
    
    return formatted;
}

// 6. Reel/Short Title Generator
function initializeReelTitleGenerator() {
    const generateBtn = document.getElementById('generate-reel-title');
    const output = document.getElementById('reel-output');
    const resultsDiv = document.getElementById('reel-results');
    
    generateBtn.addEventListener('click', () => {
        const topic = document.getElementById('reel-topic').value;
        const style = document.getElementById('reel-style').value;
        
        if (!topic) {
            alert('Please enter a video topic');
            return;
        }
        
        const titles = generateReelTitles(topic, style);
        resultsDiv.innerHTML = titles.map(title => 
            `<div class="title-option" onclick="copyTitle(this)">${title}</div>`
        ).join('');
        output.style.display = 'block';
    });
}

window.copyTitle = function(element) {
    navigator.clipboard.writeText(element.textContent);
    const original = element.textContent;
    element.textContent = '✓ Copied!';
    setTimeout(() => element.textContent = original, 1500);
};

function generateReelTitles(topic, style) {
    const titles = [];
    
    if (style === 'catchy') {
        titles.push(
            `You WON'T BELIEVE This ${topic}! 🤯`,
            `The BEST ${topic} You'll See Today!`,
            `This ${topic} Will BLOW Your Mind! 💥`,
            `${topic} That Went VIRAL! 🔥`,
            `Wait For It... ${topic} 😱`
        );
    } else if (style === 'question') {
        titles.push(
            `Is This The Best ${topic}? 🤔`,
            `Have You Tried This ${topic}?`,
            `Why Is This ${topic} So Popular?`,
            `What If I Told You About This ${topic}?`,
            `Can You Believe This ${topic}? 😮`
        );
    } else if (style === 'howto') {
        titles.push(
            `How To ${topic} in 60 Seconds! ⏱️`,
            `Easy ${topic} Tutorial 📚`,
            `Learn ${topic} Fast! 🚀`,
            `${topic} Made Simple ✨`,
            `Master ${topic} in Minutes! 💪`
        );
    } else if (style === 'listicle') {
        titles.push(
            `5 ${topic} Hacks You NEED! 🎯`,
            `Top 3 ${topic} Tips! 💡`,
            `10 ${topic} Secrets Revealed! 🔓`,
            `Best ${topic} Ideas (Part 1) 📝`,
            `3 ${topic} Mistakes to Avoid! ⚠️`
        );
    } else if (style === 'dramatic') {
        titles.push(
            `This ${topic} Changed EVERYTHING! 🌟`,
            `I Tried ${topic} For 30 Days... 😳`,
            `The ${topic} No One Talks About! 🤫`,
            `This ${topic} Broke The Internet! 💻`,
            `The Truth About ${topic}... 🎭`
        );
    }
    
    return titles;
}

// 7. Video Aspect Ratio Converter
function initializeAspectRatioConverter() {
    const calculateBtn = document.getElementById('calculate-ratio');
    const output = document.getElementById('ratio-output');
    const resultsDiv = document.getElementById('ratio-results');
    
    calculateBtn.addEventListener('click', () => {
        const width = parseInt(document.getElementById('ratio-width').value);
        const height = parseInt(document.getElementById('ratio-height').value);
        const targetRatio = document.getElementById('target-ratio').value;
        
        if (!width || !height) {
            alert('Please enter both width and height');
            return;
        }
        
        const result = calculateAspectRatio(width, height, targetRatio);
        resultsDiv.innerHTML = result;
        output.style.display = 'block';
    });
}

function calculateAspectRatio(originalWidth, originalHeight, targetRatio) {
    const [ratioWidth, ratioHeight] = targetRatio.split(':').map(Number);
    const targetAspect = ratioWidth / ratioHeight;
    
    let newWidth, newHeight;
    
    // Calculate dimensions maintaining target aspect ratio
    if (originalWidth / originalHeight > targetAspect) {
        // Image is wider - fit to height
        newHeight = originalHeight;
        newWidth = Math.round(originalHeight * targetAspect);
    } else {
        // Image is taller - fit to width
        newWidth = originalWidth;
        newHeight = Math.round(originalWidth / targetAspect);
    }
    
    // Also calculate the crop dimensions
    let cropWidth, cropHeight;
    if (originalWidth / originalHeight < targetAspect) {
        cropHeight = originalHeight;
        cropWidth = Math.round(originalHeight * targetAspect);
    } else {
        cropWidth = originalWidth;
        cropHeight = Math.round(originalWidth / targetAspect);
    }
    
    const platforms = {
        '16:9': ['YouTube', 'Facebook Video', 'LinkedIn Video'],
        '9:16': ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Instagram Stories'],
        '1:1': ['Instagram Feed', 'Facebook Square'],
        '4:5': ['Instagram Portrait'],
        '4:3': ['Classic TV'],
        '21:9': ['Ultrawide Cinematic']
    };
    
    return `
        <div class="ratio-result">
            <h4>📐 Letterbox/Pillarbox (Fit)</h4>
            <p><strong>Dimensions:</strong> ${newWidth} x ${newHeight}px</p>
            <p>Entire original image visible with black bars if needed</p>
            <div class="ratio-visual">
                <div class="ratio-box" style="width: ${Math.min(300, newWidth/4)}px; height: ${newWidth/4 * (newHeight/newWidth)}px;">
                    ${newWidth} x ${newHeight}
                </div>
            </div>
        </div>
        
        <div class="ratio-result">
            <h4>✂️ Crop to Fill</h4>
            <p><strong>Dimensions:</strong> ${cropWidth} x ${cropHeight}px</p>
            <p>Fill entire frame - some content may be cropped</p>
            <div class="ratio-visual">
                <div class="ratio-box" style="width: ${Math.min(300, cropWidth/4)}px; height: ${cropWidth/4 * (cropHeight/cropWidth)}px;">
                    ${cropWidth} x ${cropHeight}
                </div>
            </div>
        </div>
        
        <div class="ratio-result">
            <h4>📱 Best For:</h4>
            <p>${platforms[targetRatio].join(', ')}</p>
        </div>
    `;
}

// 8. Bio Link Page Generator
function initializeBioLinkGenerator() {
    const addLinkBtn = document.getElementById('add-link');
    const generateBtn = document.getElementById('generate-bio-page');
    const output = document.getElementById('bio-output');
    const previewDiv = document.getElementById('bio-preview');
    const downloadBtn = document.getElementById('download-bio-html');
    
    let generatedHTML = '';
    
    addLinkBtn.addEventListener('click', () => {
        const container = document.getElementById('bio-links-container');
        const linkItem = document.createElement('div');
        linkItem.className = 'link-item';
        linkItem.innerHTML = `
            <input type="text" placeholder="Link Title" class="link-title">
            <input type="url" placeholder="https://..." class="link-url">
            <button class="btn-remove">✕</button>
        `;
        container.appendChild(linkItem);
        
        linkItem.querySelector('.btn-remove').addEventListener('click', () => {
            linkItem.remove();
        });
    });
    
    // Add remove functionality to initial link
    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.link-item').remove();
        });
    });
    
    generateBtn.addEventListener('click', () => {
        const name = document.getElementById('bio-name').value;
        const description = document.getElementById('bio-description').value;
        const theme = document.getElementById('bio-theme').value;
        
        if (!name) {
            alert('Please enter your name/brand');
            return;
        }
        
        const links = [];
        document.querySelectorAll('.link-item').forEach(item => {
            const title = item.querySelector('.link-title').value;
            const url = item.querySelector('.link-url').value;
            if (title && url) {
                links.push({ title, url });
            }
        });
        
        if (links.length === 0) {
            alert('Please add at least one link');
            return;
        }
        
        const { preview, html } = generateBioPage(name, description, theme, links);
        previewDiv.innerHTML = preview;
        generatedHTML = html;
        output.style.display = 'block';
    });
    
    downloadBtn.addEventListener('click', () => {
        const blob = new Blob([generatedHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'bio-link-page.html';
        link.click();
        URL.revokeObjectURL(url);
    });
}

function generateBioPage(name, description, theme, links) {
    const themes = {
        purple: { bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', text: '#ffffff' },
        blue: { bg: 'linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)', text: '#ffffff' },
        pink: { bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', text: '#ffffff' },
        green: { bg: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', text: '#ffffff' },
        dark: { bg: '#1f2937', text: '#ffffff' }
    };
    
    const selectedTheme = themes[theme];
    
    const linksHTML = links.map(link => `
        <a href="${link.url}" class="bio-link-item" target="_blank" rel="noopener">
            ${link.title}
        </a>
    `).join('');
    
    const preview = `
        <div style="text-align: center; padding: 20px; background: ${selectedTheme.bg}; color: ${selectedTheme.text}; border-radius: 12px;">
            <h2 style="margin-bottom: 10px;">${name}</h2>
            <p style="margin-bottom: 30px; opacity: 0.9;">${description}</p>
            ${linksHTML}
        </div>
    `;
    
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name} - Links</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
            background: ${selectedTheme.bg};
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            width: 100%;
            text-align: center;
            color: ${selectedTheme.text};
        }
        h1 {
            font-size: 2rem;
            margin-bottom: 10px;
        }
        .description {
            margin-bottom: 40px;
            opacity: 0.9;
            font-size: 1.1rem;
        }
        .bio-link-item {
            display: block;
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(10px);
            padding: 18px;
            margin: 15px 0;
            border-radius: 12px;
            text-decoration: none;
            color: ${selectedTheme.text};
            font-weight: 600;
            transition: all 0.3s ease;
            border: 2px solid rgba(255, 255, 255, 0.3);
        }
        .bio-link-item:hover {
            transform: scale(1.05);
            background: rgba(255, 255, 255, 0.3);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>${name}</h1>
        <p class="description">${description}</p>
        ${linksHTML}
    </div>
</body>
</html>`;
    
    return { preview, html };
}
