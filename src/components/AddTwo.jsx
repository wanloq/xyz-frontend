function AddTwo() {
    const addTwo = (a, b) => a + b;
    return (
        <div>
            <h3 className="pt-6 font-bold">Adding two numbers </h3>
            <h2>The result is <span className="font-bold text-lg text-green-500">{addTwo(75,25)}</span></h2>
        </div>
    )
}

export default AddTwo;