import loader from "/loader.gif";

const Loader = () => {
  return (
    <div className="flex items-center justify-center w-screen h-screen bg-black">
      <img src={loader} alt="" className="h-[60%] object-cover"></img>
    </div>
  );
};

export default Loader;
