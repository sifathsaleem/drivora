import HeroImg from "../assets/hero.jpg";
import BookingWidget from "../components/BookingWidget";

const Home = () => {
  return (
    <main>
      <section className="hero w-full relative">
        <img className="w-full h-[600px] object-cover" src={HeroImg} alt="" />
        <div className="flex justify-between px-4 inset-x-0 max-w-[1200px] mx-auto absolute bottom-[80px]">
          <h1 className="text-7xl text-primary">
            <span className="text-break">Premium Car</span>
            <span className="text-break"> Rental</span>
          </h1>

          <p className="self-end text-muted">
            <span className="text-break">We want you to have a stress-free rental experience, so we make</span>
            <span className="text-break"> it easy to hire a car — by providing simple search tools, customer</span>
            <span className="text-break"> reviews and plenty of pick-up locations across the city.</span>
          </p>
        </div>
        <BookingWidget />
      </section>

      <section className="max-w-[1200px]">home</section>
    </main>
  );
};

export default Home;
