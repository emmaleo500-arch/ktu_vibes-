// ===== Global Functions =====

// Toggle dropdown menus
function toggleDropdown(dropdownId) {
    const dropdown = document.getElementById(dropdownId);
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
        if (!event.target.closest('.dropdown')) {
            menu.classList.remove('show');
        }
    });
});

// Toggle like on posts
function toggleLike(button) {
    const isLiked = button.classList.contains('liked');
    const likeCount = button.closest('.post').querySelector('.post-stats span:first-child');
    
    if (isLiked) {
        button.classList.remove('liked');
        button.innerHTML = '❤️ Like';
        // Decrease like count
        const currentLikes = parseInt(likeCount.textContent);
        likeCount.textContent = `❤️ ${currentLikes - 1} likes`;
    } else {
        button.classList.add('liked');
        button.innerHTML = '❤️ Liked';
        // Increase like count
        const currentLikes = parseInt(likeCount.textContent);
        likeCount.textContent = `❤️ ${currentLikes + 1} likes`;
        // Add animation
        button.classList.add('pulse');
        setTimeout(() => button.classList.remove('pulse'), 300);
    }
}

// Toggle comments section
function toggleComments(button) {
    const post = button.closest('.post');
    const commentsSection = post.querySelector('.comments-section');
    if (commentsSection) {
        const isHidden = commentsSection.style.display === 'none' || !commentsSection.style.display;
        commentsSection.style.display = isHidden ? 'block' : 'none';
        if (isHidden) {
            commentsSection.classList.add('fade-in');
        }
    }
}

// Submit comment
function submitComment(input) {
    if (input.value.trim()) {
        const commentSection = input.closest('.comments-section') || input.closest('.post').querySelector('.comments-section');
        const comment = document.createElement('div');
        comment.className = 'comment fade-in';
        comment.innerHTML = `
            <img src="https://ui-avatars.com/api/?name=John+Doe&background=1877f2&color=fff" alt="John Doe" class="avatar avatar-sm">
            <div class="comment-body">
                <div class="comment-author">John Doe</div>
                <div class="comment-text">${input.value}</div>
                <div class="comment-time">Just now</div>
            </div>
        `;
        // Insert before the comment input
        const commentInput = commentSection.querySelector('.comment-input');
        commentSection.insertBefore(comment, commentInput);
        input.value = '';
        
        // Update comment count
        const post = input.closest('.post');
        const stats = post.querySelector('.post-stats span:nth-child(2)');
        if (stats) {
            const currentComments = parseInt(stats.textContent);
            stats.textContent = `💬 ${currentComments + 1} comments`;
        }
    }
}

// Handle Enter key in comment inputs
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.comment-input input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                submitComment(this);
            }
        });
    });
});

// Create a new post
function createPost() {
    const input = document.getElementById('postInput');
    if (input && input.value.trim()) {
        const feed = document.querySelector('main .post:last-child')?.closest('main');
        if (feed) {
            const post = document.createElement('div');
            post.className = 'post fade-in';
            post.innerHTML = `
                <div class="post-header">
                    <img src="https://ui-avatars.com/api/?name=John+Doe&background=1877f2&color=fff" alt="John Doe" class="avatar">
                    <div>
                        <div class="post-author">John Doe</div>
                        <div class="post-time">Just now</div>
                    </div>
                    <span style="margin-left: auto; color: var(--text-secondary); cursor: pointer;">⋯</span>
                </div>
                <div class="post-content">
                    <p>${input.value}</p>
                </div>
                <div class="post-stats">
                    <span>❤️ 0 likes</span>
                    <span>💬 0 comments</span>
                    <span>↗️ 0 shares</span>
                </div>
                <div class="post-actions">
                    <button class="action-btn" onclick="toggleLike(this)">❤️ Like</button>
                    <button class="action-btn" onclick="toggleComments(this)">💬 Comment</button>
                    <button class="action-btn">↗️ Share</button>
                </div>
                <div class="comments-section" style="display: none; margin-top: 12px;">
                    <div class="comment-input">
                        <img src="https://ui-avatars.com/api/?name=John+Doe&background=1877f2&color=fff" alt="Avatar" class="avatar avatar-sm">
                        <input type="text" placeholder="Write a comment...">
                    </div>
                </div>
            `;
            // Insert after the create post box
            const createPost = feed.querySelector('.create-post');
            feed.insertBefore(post, createPost.nextSibling);
            
            // Add comment functionality to new post
            post.querySelector('.comment-input input').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    submitComment(this);
                }
            });
            
            input.value = '';
            alert('Post created successfully!');
        }
    }
}

// Handle create post Enter key
document.addEventListener('DOMContentLoaded', function() {
    const postInput = document.getElementById('postInput');
    if (postInput) {
        postInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                createPost();
            }
        });
    }
});

// Friend request actions
function sendFriendRequest(button) {
    button.textContent = '✓ Sent';
    button.className = 'btn btn-secondary btn-sm';
    button.disabled = true;
    alert('Friend request sent!');
}

function acceptFriendRequest(button) {
    const card = button.closest('.friend-card');
    button.textContent = '✓ Friends';
    button.className = 'btn btn-success btn-sm';
    button.disabled = true;
    alert('Friend request accepted!');
}

// Group actions
function joinGroup(button) {
    if (button.textContent === 'Join') {
        button.textContent = '✓ Joined';
        button.className = 'btn btn-success btn-sm';
        alert('You joined the group!');
    } else {
        button.textContent = 'Join';
        button.className = 'btn btn-primary btn-sm';
        alert('You left the group.');
    }
}

// Notification actions
function markAllRead() {
    document.querySelectorAll('.notification-item.unread').forEach(item => {
        item.classList.remove('unread');
        const badge = item.querySelector('span:last-child');
        if (badge && badge.textContent === 'New') {
            badge.remove();
        }
    });
    // Update badge count
    const badge = document.querySelector('.badge');
    if (badge) badge.remove();
    alert('All notifications marked as read');
}

// Toggle switch for settings
function toggleSwitch(element) {
    element.classList.toggle('active');
}

// Save settings
function saveSettings() {
    alert('Settings saved successfully!');
}

// Upload profile picture
function uploadProfilePicture() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const avatar = document.querySelector('.profile-header .avatar:first-child');
                if (avatar) {
                    avatar.src = event.target.result;
                }
                alert('Profile picture updated!');
            };
            reader.readAsDataURL(file);
        }
    };
    input.click();
}

// Search functionality
function performSearch(input) {
    const query = input.value.trim();
    if (query.length > 2) {
        console.log('Searching for:', query);
        // In a real app, this would make an API call
    }
}

// Load more posts
function loadMorePosts() {
    const button = document.querySelector('.load-more');
    if (button) {
        button.textContent = 'Loading...';
        button.disabled = true;
        setTimeout(() => {
            button.textContent = 'Load More';
            button.disabled = false;
            alert('More posts loaded!');
        }, 1500);
    }
}

// Initialize tooltips
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('[title]').forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('title');
            tooltip.style.cssText = `
                position: absolute;
                background: #333;
                color: white;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 0.75rem;
                pointer-events: none;
                z-index: 1000;
                transform: translateY(-100%);
                margin-top: -8px;
            `;
            document.body.appendChild(tooltip);
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width/2 - tooltip.offsetWidth/2 + 'px';
            tooltip.style.top = rect.top + 'px';
            this._tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                this._tooltip = null;
            }
        });
    });
});

console.log('Facebook Clone JavaScript loaded successfully! 🚀');
console.log('Features available:');
console.log('✅ Like/Unlike posts');
console.log('✅ Comment on posts');
console.log('✅ Create new posts');
console.log('✅ Friend requests');
console.log('✅ Real-time notifications');
console.log('✅ Messaging');
console.log('✅ Groups');
console.log('✅ Settings & privacy controls');