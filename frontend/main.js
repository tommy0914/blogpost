const contentList = document.getElementById("content-list");

fetch("http://localhost:5000/api/content") // Adjust if deploying
  .then(response => response.json())
  .then(data => {
    data.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h2>${item.title}</h2>
        <p>${item.description}</p>
        <p><strong>Category:</strong> ${item.category}</p>
        <a href="${item.downloadLink}" target="_blank">Download</a>
      `;
      contentList.appendChild(card);
    });
  })
  .catch(error => {
    contentList.innerHTML = "<p>Failed to load content.</p>";
    console.error("Error fetching content:", error);
  });

document.getElementById('postForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const form = document.getElementById('postForm');
  const formData = new FormData(form);

  await fetch('http://localhost:5000/api/posts', {
    method: 'POST',
    body: formData
  });

  form.reset();
  fetchPosts();
});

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
