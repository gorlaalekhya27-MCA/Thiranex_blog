let posts =
    JSON.parse(localStorage.getItem("blogPosts")) || [

        {
            id: 1,

            title:
                "Welcome to MyBlog",

            author:
                "Admin",

            content:
                "Welcome to our blogging platform! Share your thoughts, ideas and experiences with everyone.",

            date:
                new Date().toLocaleDateString(),

            likes:
                0,

            comments: []

        }

    ];


/* SAVE DATA */

function savePosts() {

    localStorage.setItem(
        "blogPosts",
        JSON.stringify(posts)
    );

}


/* NAVIGATION */

function showSection(sectionName) {

    document
        .querySelectorAll(".section")
        .forEach(section => {

            section.classList.remove("active");

        });


    document
        .getElementById(sectionName)
        .classList.add("active");

}


/* CREATE POST */

function createPost() {

    const title =
        document
            .getElementById("postTitle")
            .value
            .trim();


    const author =
        document
            .getElementById("postAuthor")
            .value
            .trim();


    const content =
        document
            .getElementById("postContent")
            .value
            .trim();


    if (!title || !author || !content) {

        alert(
            "Please fill in all fields."
        );

        return;

    }


    const newPost = {

        id:
            Date.now(),

        title:
            title,

        author:
            author,

        content:
            content,

        date:
            new Date().toLocaleDateString(),

        likes:
            0,

        comments:
            []

    };


    posts.unshift(newPost);


    savePosts();


    document
        .getElementById("postTitle")
        .value = "";


    document
        .getElementById("postAuthor")
        .value = "";


    document
        .getElementById("postContent")
        .value = "";


    alert(
        "Post published successfully!"
    );


    showSection("home");

    displayPosts();

}


/* DISPLAY POSTS */

function displayPosts() {

    const container =
        document.getElementById(
            "postsContainer"
        );


    const search =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase();


    container.innerHTML = "";


    const filteredPosts =
        posts.filter(post =>

            post.title
                .toLowerCase()
                .includes(search)

            ||

            post.content
                .toLowerCase()
                .includes(search)

            ||

            post.author
                .toLowerCase()
                .includes(search)

        );


    if (filteredPosts.length === 0) {

        container.innerHTML = `

            <div class="empty">

                <h3>
                    No posts found
                </h3>

                <p>
                    Try another search.
                </p>

            </div>

        `;

        return;

    }


    filteredPosts.forEach(post => {

        const postElement =
            document.createElement("article");


        postElement.className = "post";


        postElement.innerHTML = `

            <h2>
                ${escapeHTML(post.title)}
            </h2>


            <div class="post-info">

                By
                <strong>
                    ${escapeHTML(post.author)}
                </strong>

                •
                ${post.date}

            </div>


            <div class="post-content">

                ${escapeHTML(post.content)}

            </div>


            <div class="post-actions">

                <button
                    class="like-btn"
                    onclick="likePost(${post.id})">

                    ❤️
                    ${post.likes}

                </button>


                <button
                    class="edit-btn"
                    onclick="editPost(${post.id})">

                    ✏️ Edit

                </button>


                <button
                    class="delete-btn"
                    onclick="deletePost(${post.id})">

                    🗑️ Delete

                </button>

            </div>


            <div class="comments">

                <h3>
                    💬 Comments
                </h3>


                <div>

                    ${displayComments(post)}

                </div>


                <div class="comment-form">

                    <input
                        type="text"
                        id="name-${post.id}"
                        placeholder="Your name"
                    >


                    <input
                        type="text"
                        id="comment-${post.id}"
                        placeholder="Write a comment..."
                    >


                    <button
                        onclick="addComment(${post.id})">

                        Comment

                    </button>

                </div>

            </div>

        `;


        container.appendChild(
            postElement
        );

    });

}


/* DISPLAY COMMENTS */

function displayComments(post) {

    if (
        !post.comments ||
        post.comments.length === 0
    ) {

        return `
            <p style="color:#888;">
                No comments yet.
            </p>
        `;

    }


    return post.comments
        .map(comment => `

            <div class="comment">

                <strong>
                    ${escapeHTML(comment.name)}
                </strong>

                <p>
                    ${escapeHTML(comment.text)}
                </p>

            </div>

        `)
        .join("");

}


/* ADD COMMENT */

function addComment(postId) {

    const name =
        document
            .getElementById(
                `name-${postId}`
            )
            .value
            .trim();


    const text =
        document
            .getElementById(
                `comment-${postId}`
            )
            .value
            .trim();


    if (!name || !text) {

        alert(
            "Please enter your name and comment."
        );

        return;

    }


    const post =
        posts.find(
            post =>
                post.id === postId
        );


    if (!post) return;


    post.comments.push({

        name:
            name,

        text:
            text

    });


    savePosts();

    displayPosts();

}


/* LIKE POST */

function likePost(postId) {

    const post =
        posts.find(
            post =>
                post.id === postId
        );


    if (!post) return;


    post.likes++;


    savePosts();

    displayPosts();

}


/* EDIT POST */

function editPost(postId) {

    const post =
        posts.find(
            post =>
                post.id === postId
        );


    if (!post) return;


    const newTitle =
        prompt(
            "Edit post title:",
            post.title
        );


    if (newTitle === null) return;


    const newContent =
        prompt(
            "Edit post content:",
            post.content
        );


    if (newContent === null) return;


    if (
        newTitle.trim() === "" ||
        newContent.trim() === ""
    ) {

        alert(
            "Title and content cannot be empty."
        );

        return;

    }


    post.title =
        newTitle.trim();


    post.content =
        newContent.trim();


    savePosts();

    displayPosts();

}


/* DELETE POST */

function deletePost(postId) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this post?"
        );


    if (!confirmDelete) return;


    posts =
        posts.filter(
            post =>
                post.id !== postId
        );


    savePosts();

    displayPosts();

}


/* SECURITY */

function escapeHTML(text) {

    const div =
        document.createElement("div");


    div.textContent = text;


    return div.innerHTML;

}


/* INITIAL LOAD */

displayPosts();