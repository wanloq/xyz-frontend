
function CourseCard({Icon, title, price}) {
    return(
        <div className="rounded-xl border border-black/30 p-5 text-center flex flex-col">
            <span className="h-full grid grid-cols-1 items-start justify-center text-center"><Icon fill="yellow" color="red" size={48} /></span>
            <h3 className="font-bold text-xl">{title}</h3>
            <span>{price}</span>
        </div>
    )
}

export default CourseCard;