// Ineza Aurore
//Q1
// Authors
async function fetchPosts(userId) {
  try {
    const response = await fetch(
      
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}&_embed=comments&_expand=user`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data; // this will be an array of posts
  } catch (error) {
    console.error("There has been a problem with your fetch operation:", error);
    return null;
  }
}

async function displayPosts() {
  const posts = await fetchPosts(1); // get posts of user 1
  if (posts && posts.length > 0) {
    posts.forEach((post) => {
      console.log("Post title:", post.title);
      console.log("Post body:", post.body);
      console.log("User:", post.user.name);
      console.log("Comments:", post.comments);
      console.log("------------");
    });
  } else {
    console.log("No posts available");
  }
}

// call the function
displayPosts();
