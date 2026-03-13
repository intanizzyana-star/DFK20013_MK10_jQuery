function semak()
{
    var username = $("#username").val();
    var password = $("#password").val();

    if(username == "" || password == "")
    {
        $("#popupText").text("Please fill in all fields :)");
        $("#popup").popup("open");
        return false;
    }
    
    $("#user").text(username);
    $.mobile.changePage("#page2");
    return false; 
}