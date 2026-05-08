const Home = () => {

    const handleClick = () => {
        console.log ('Hello, World! ');
    }

    return ( 
        <div className="Home">
            <h2>Homepage</h2>
            <button onClick = {handleClick}>Click Me</button>
        </div>
     );
}
 
export default Home;