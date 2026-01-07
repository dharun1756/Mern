function Posts() {
//Create a state to store the data from URL
const [posts, setPosts] = useState([]);
//useEffect runs when the component is loaded
useEffect(() => {
axios.get(API_URL)
.then(res => { I
setPosts (res.data);
})}, []);
return (
<div>Posts</div>
)
}
export default Posts