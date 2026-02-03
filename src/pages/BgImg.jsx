import bg from "../assets/images/bg.jpg"
const BgImg = () => {
    return (
        <div className="bgimg fixed top-0 left-0 z-0 right-0 bottom-0 min-h-screen flex items-center justify-center pt-[130px] bg-[#eaf2ff1e] px-4"
            style={{ backgroundImage: `url(${bg})` }}> </div>
    )
}

export default BgImg