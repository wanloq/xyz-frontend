import courses from "../data/courses";
import CourseCard from "./CourseCard";

function CourseList() {
    return (
        <>
            <div className="">
                <div className="flex flex-col justify-between text-center">
                    <h2 className="font-bold text-4xl">Our Courses</h2>
                    <p>What interests you?</p>
                </div>
                <div className="grid grid-cols-3 gap-5 justify-between m-10">
                    {
                        courses.map((course) => (
                            <CourseCard 
                                key = {course.id}
                                // Icon = {course.Icon}
                                // title = {course.title}
                                // price = {course.price}
                                {...course}
                            />

                            ))
                    }
                </div>
            </div>
        </>
    )
}

export default CourseList;