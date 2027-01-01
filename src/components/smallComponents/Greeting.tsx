function Greeting() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-text-body text-(length:--heading-size) ">
        Good evening, Esmira
      </h1>
      <p className="text-text-body text-xs md:text-base text-(length:--subtitle-size) ">
        Here's what you need to get done today.
      </p>
    </div>
  );
}
export default Greeting;
