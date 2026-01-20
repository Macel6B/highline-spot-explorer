$(function(){
    
    $.getJSON('data.json', function(data){
        var template = $('#spotimagestemplate').html();
        var html = Mustache.to_html(template, data);
        $('.spotimages').html(html);
        $('.spotimages').cycle({
            fx: 'fade',
            pause: 1,
            next: '#next',
            prev: '#prev',
            speed: 1000,
            timeout: 1000
        }); 

    });

});