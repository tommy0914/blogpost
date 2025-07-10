async function fetchPosts() {
  const res = await fetch('http://localhost:5000/api/posts');
  const posts = await res.json();
  const postsDiv = document.getElementById('posts');
  postsDiv.innerHTML = '';
  posts.reverse().forEach(post => {
    const div = document.createElement('div');
    div.className = 'post';
    div.innerHTML = `
      <h2>${post.title}</h2>
      ${post.image ? `<img src="http://localhost:5000${post.image}" alt="Post image" class="post-image" />` : ''}
      <p>${post.content}</p>
    `;
    postsDiv.appendChild(div);
  });
}

fetchPosts();

// ...inside your submit handler...
if (imageInput.files && imageInput.files[0]) {
  image = await toBase64(imageInput.files[0]);
}