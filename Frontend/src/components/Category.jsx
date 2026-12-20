import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@base-ui/react/button"

const Category = () => {
    const categories = [
        "web developer", "flutter developer", "react js ", "full stack developer", "Laravel developer", "nextjs developer", "react native"
    ]
    return (
        <div className='w-full mx-auto py-12 flex justify-center items-center'>
            <Carousel className="w-full max-w-lg ">
                <CarouselContent>
                    {categories.map((category ,  index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                            <Button className="flex justify-center items-center h-9 w-36 bg-orange-600 text-white rounded-full hover:bg-orange-700">{category}</Button>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    )
}

export default Category
