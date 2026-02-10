type Direction = "north" | "south" | "east" | "west";

function move(direction: Direction) {
    console.log("Moving in direction: " + direction);
}   

move("north");
move("south");
move("east");
move("west");