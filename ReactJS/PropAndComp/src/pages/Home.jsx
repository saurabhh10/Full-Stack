import studentDetails from "../components/studentDetails"

const Home = ()=>{
    return (
        <>
        <div>This is home page </div>
        <studentDetails Name="ABCD" Age="24" />
        <studentDetails Name="ABCD" Age="23" />
        <studentDetails Name="ABCD" Age="22" />
        </>
    );
};

export default Home; 