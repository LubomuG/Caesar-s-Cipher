let alphabet = [];
for(let i = 97; i <= 122; i++) {
    alphabet.push(String.fromCharCode(i));
}

function chypter(password, key) {
    let result = ``;
    
    for(let i = 0; i < password.length; i++) {
        let char = password[i];
        let isUpperCase = char === char.toUpperCase() && char !== char.toLowerCase();
        let lowerChar = char.toLowerCase();
        let currentIndex = alphabet.indexOf(lowerChar);
        
        if(currentIndex === -1) {
            result += char;
            continue;
        }
        
        let newIndex = (currentIndex + key) % 26;
        let newChar = alphabet[newIndex];
        
        if(isUpperCase) {
            newChar = newChar.toUpperCase();
        }
        
        result += newChar;
    }
    return result;
}

function dechypter(password, key) {
    let result = ``;
    
    for(let i = 0; i < password.length; i++) {
        let char = password[i];
        let isUpperCase = char === char.toUpperCase() && char !== char.toLowerCase();
        let lowerChar = char.toLowerCase();
        let currentIndex = alphabet.indexOf(lowerChar);
        
        if(currentIndex === -1) {
            result += char;
            continue;
        }
        
        let newIndex = (currentIndex - key + 26) % 26;
        let newChar = alphabet[newIndex];
        
        if(isUpperCase) {
            newChar = newChar.toUpperCase();
        }
        
        result += newChar;
    }
    return result;
}

function initTheme() {
    let savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    if(theme === 'dark') {
        $('body').addClass('dark-theme');
        $('#themeBtn').html('<i class="fas fa-sun"></i>');
        $('#themeBtn').css({
            'background-color': '#f5f6fa',
            'color': '#2d3436'
        });
    } else {
        $('body').removeClass('dark-theme');
        $('#themeBtn').html('<i class="fas fa-moon"></i>');
        $('#themeBtn').css({
            'background-color': '#ffffff',
            'color': '#2d3436'
        });
    }
    localStorage.setItem('theme', theme);
}

$(document).ready(function() {
    initTheme();
    
    $('#themeBtn').click(function() {
        let currentTheme = $('body').hasClass('dark-theme') ? 'dark' : 'light';
        let newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
    
    $('#chypterBtn').click(function(){
        let input = $('#password').val();
        let key = parseInt($('#key').val());
        
        if(input.trim() === '') {
            $('#result').val('');
            return;
        }
        
        let result = chypter(input, key);
        $('#result').val(result);
    });
    
    $('#dechypterBtn').click(function(){
        let input = $('#password').val();
        let key = parseInt($('#key').val());
        
        if(input.trim() === '') {
            $('#result').val('');
            return;
        }
        
        let result = dechypter(input, key);
        $('#result').val(result);
    });
    
    $('#clearBtn').click(function(){
        $('#password').val('');
        $('#result').val('');
        $('#password').focus();
    });
});