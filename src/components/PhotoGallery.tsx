import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import slide1 from "@/assets/gallery/slide-1.png";
import slide2 from "@/assets/gallery/slide-2.png";
import slide3 from "@/assets/gallery/slide-3.png";
import slide4 from "@/assets/gallery/slide-4.png";

interface Slide {
  src: string;
  alt: string;
}

const PhotoGallery = () => {
  const slides: Slide[] = [
    {
      src: slide1,
      alt: "Photo Gallery - Florida 2000, We Never Sleep, Typewriter circa 1967, Stephen King in College, Rock Bottom Remainders, circa 1991"
    },
    {
      src: slide2,
      alt: "Photo Gallery - July 4 1952 Family Photo, School Photo, First Car David King, Study Dammit, Head Shot"
    },
    {
      src: slide3,
      alt: "Photo Gallery - Rockefeller Plaza 1998, Press Photo, Majestic Theatre Dallas, 6th Floor Museum Reception"
    },
    {
      src: slide4,
      alt: "Photo Gallery - JFK Library Events"
    }
  ];

  return (
    <div className="mt-16 mb-12">
      <h2 className="text-[42px] font-serif mb-8">Photo Gallery</h2>
      
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="w-full">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-auto"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-0 -translate-x-12" />
        <CarouselNext className="right-0 translate-x-12" />
      </Carousel>
    </div>
  );
};

export default PhotoGallery;
