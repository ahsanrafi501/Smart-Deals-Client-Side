import LatestProducts from "../LatestProducts/LatestProducts";

const latestProductsPromise = fetch("http://localhost:3000/latest-products").then(res => res.json());
const Home = () => {
    return (
        <div>
            <p>THis is home</p>
            <LatestProducts  latestProductsPromise={latestProductsPromise}></LatestProducts>
        </div>
    );
};

export default Home;