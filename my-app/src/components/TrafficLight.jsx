function TrafficLight({ color }) {
    let message;

    switch (color) {
        case "red":
            message = "Stop";
            break;
        case "yellow":
            message = "Slow Down";
            break;
        case "green":
            message = "Go";
            break;
        default:
            message = "Invalid Signal";
    }

    return (
        <p>
            <span
                style={{
                    display: "inline-block",
                    width: "15px",
                    height: "15px",
                    borderRadius: "50%",
                    backgroundColor: color,
                    marginRight: "8px"
                }}
            ></span>

            {color}: {message}
        </p>)
}

export default TrafficLight;