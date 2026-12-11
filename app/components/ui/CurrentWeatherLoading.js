const CurrentWeatherLoading = () => {
  return (
    <section className="grid animate-pulse gap-8 py-12 md:grid-cols-2 md:items-center">
      <div>
        <div className="mb-4 h-6 w-52 rounded-md bg-white/10" />

        <div className="h-4 w-40 rounded bg-white/10" />

        <div className="mt-5 flex items-start gap-3">
          <div className="h-20 w-32 rounded-lg bg-white/10" />
          <div className="mt-3 h-6 w-6 rounded bg-white/10" />
        </div>

        <div className="mt-3 h-4 w-32 rounded bg-white/10" />
      </div>

      <div className="flex items-center justify-start gap-6 md:justify-end">
        <div className="h-24 w-24 shrink-0 rounded-full bg-white/10 md:h-32 md:w-32" />

        <div className="flex-1 space-y-4 md:max-w-52">
          <div className="h-7 w-40 rounded bg-white/10" />

          <div className="space-y-3">
            <div className="h-4 w-36 rounded bg-white/10" />
            <div className="h-4 w-32 rounded bg-white/10" />
            <div className="h-4 w-36 rounded bg-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentWeatherLoading;
