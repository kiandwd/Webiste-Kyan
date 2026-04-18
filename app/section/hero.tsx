import Image from "next/image";

export default function Hero() {
  return (
    <div className="flex flex-col items-center mt-10">
      <div className="w-44 h-44 rounded-full overflow-hidden">
        <Image
          src="/image/face.jpg"
          alt="face"
          width={200}
          height={200}
          className="w-full h-full object-cover object-center"
        />
      </div>
      <h1 className="text-xl sm:text-3xl font-bold mt-5 tracking-tighter">
        👋Rayhan Kyananda Widodo🚀
      </h1>
      <p className="text-center w-full max-w-md mt-5">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, doloribus?
        Ab temporibus explicabo saepe perspiciatis, eligendi quod minus error
        ullam tempora quas accusantium itaque placeat mollitia, nemo magni, quam
        voluptas!
      </p>
    </div>
  );
}