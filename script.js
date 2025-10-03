// Ineza Aurore
//Q1
// Authors
const authors = [
  { id: 1, name: "Aline", articleIds: [101, 102] },
  { id: 2, name: "keza", articleIds: [103] }
];

// Comments
const comments = [
  { id: 101, content: "Great article!" },
  { id: 101, content: "Very helpful!" },
  { id: 102, content: "Loved this!" },
  { id: 103, content: "Nice explanation!" }
];

// Function to get comments by author name
const mergedData = authors.map(author => {
  // Collect comments for this author's articles
  const authorComments = comments.filter(comment =>
    author.articleIds.includes(comment.id)
  );

  // Return structured object
  return {
    id: author.id,
    name: author.name,
    articles: author.articleIds,
    comments: authorComments
  };
});

console.log(mergedData);
async function fetchData(userId){

    try{
        console.log('Fetching data:', userId);
        // make the fetch request
        const response=await fetch(`https://jsonplaceholder.typicode.com/posts?_embed=comments&_expand=user'&id=${userId}`);
        // check if the response is ok (status in the range 200-299)
       if(!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`);
       }
       // parse the JSON from the response
         const data=await response.json();
         return data;
            // console.log(data);
