function event_body_click(){
    console.log("User clicked on <body> tag");
};
document.body.addEventListener("click", event_body_click());

function event_window_scroll(){
    console.log("User scrolled");
}
window;addEventListener("scroll", event_window_scroll);
function event_mouse_move(event){
    const mouse_x = event.clientX;
    const mouse_y = event.clientY;
    console.log("Mouse position : (" + mouse_x + " , " + mouse_y + ").")
}

window.addEventListener("mousemove", event_mouse_move);

const input = document.querySelector("#email");
function event_get_keydown(e){
    if (e.key == ' '){
        console.log("User keydown : white-space");
    }
    else{
        console.log("User keydown : " + e.key);
    }
}

// document.addEventListener("keydown", event_get_keydown); // funciona para ate fora da caixa de input
input.addEventListener("keydown", event_get_keydown);    // funciona somente para a caixa de input