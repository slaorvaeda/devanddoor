export default function Container({ children }) {
  return (
    <div className="mx-auto flex w-full max-w-[95vw] flex-col items-center gap-28 px-6 pb-24 pt-10 sm:px-10 md:px-14 xl:max-w-[1400px]">
      {children}
    </div>
  );
}

