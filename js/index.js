// ! HTML Elements
var Cards = document.querySelector('#cardContainer');
var Name = document.querySelector('#Name');
var Email = document.querySelector('#Email');
var Phone = document.querySelector('#Phone');
var Age = document.querySelector('#Age');
var Password = document.querySelector('#Password');
var Password2 = document.querySelector('#Password2');
var Button = document.querySelector('.button');
var Eye = document.querySelector('.show');
var seeIconn = document.querySelector('.see');
var Menu = document.querySelector('.nav-menu');
var Navbar = document.querySelector('.navdar');
var SideNavbar = document.querySelector('.sideNavdar');
var Search = document.querySelector('.search');
var moved = false;
var Data = {};


// ! Regex

var RegexName = /^[A-Za-z0-9 ]{1,36}$/;
var RegexEmail = /^[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+$/;
var RegexPhone = /^01[1250][0-9]{8}$/;
var RegexAge = /^(1[6-9]|[2-9][0-9]|100)$/;
var RegexPassword = /^[0-9A-Za-z ]{8,}$/;


// ! Functions

function Validite(regex, input) {
  if (regex.test(input.value)) {
    input.classList.remove('border-danger')
    input.classList.add('border-white')
    input.nextElementSibling.classList.remove('visible')
    input.nextElementSibling.classList.add('invisible')
    Button.classList.remove('animate__shakeX')
    Button.classList.remove('btn-danger')
    Button.classList.add('btn-outline-dark')
    input.nextElementSibling.classList.remove('animate__flipInX')

  } else {
    input.classList.replace('border-white', 'border-danger')
    input.nextElementSibling.classList.replace('invisible', 'visible')
    input.nextElementSibling.classList.add('animate__flipInX')
    Button.classList.add('animate__shakeX')
    Button.classList.replace('btn-outline-dark', 'btn-danger')
  }
  if (input.value === '') {
    input.classList.remove('border-danger')
    input.classList.add('border-white')
    input.nextElementSibling.classList.remove('visible')
    input.nextElementSibling.classList.add('invisible')
    Button.classList.remove('animate__shakeX')
    Button.classList.remove('btn-danger')
    Button.classList.add('btn-outline-dark')
    input.nextElementSibling.classList.remove('animate__flipInX')
  }
}

function generateStars(vote) {
  let fullStars = Math.round(vote / 2);
  let starsHTML = '';

  for (let i = 1; i <= fullStars; i++) {
    starsHTML += `<i class="fa-solid fa-star text-warning fs-6"></i>`;
  }

  return starsHTML;
}

function roundOne(num) {
  return Math.round(num * 10) / 10;
}

function addHoverEffects() {
  var inners = document.querySelectorAll('.inner');

  for (let i = 0; i < inners.length; i++) {
    let inner = inners[i];

    inner.addEventListener('mouseenter', function() {
      inner.querySelector('.layer').style.opacity = '1';
      inner.querySelector('.title').classList.replace(
          'animate__slideOutLeft', 'animate__slideInDown');
      inner.querySelector('.decs').classList.replace(
          'animate__slideOutLeft', 'animate__flipInX');
      inner.querySelector('.date').classList.replace(
          'animate__slideOutLeft', 'animate__slideInUp');
      inner.querySelector('.stars').classList.replace(
          'animate__slideOutLeft', 'animate__slideInUp');
      inner.querySelector('.rate').classList.replace(
          'animate__slideOutLeft', 'animate__slideInUp');
    });

    inner.addEventListener('mouseleave', function() {
      inner.querySelector('.layer').style.opacity = '0';
      inner.querySelector('.title').classList.replace(
          'animate__slideInDown', 'animate__slideOutLeft');
      inner.querySelector('.decs').classList.replace(
          'animate__flipInX', 'animate__slideOutLeft');
      inner.querySelector('.date').classList.replace(
          'animate__slideInUp', 'animate__slideOutLeft');
      inner.querySelector('.stars').classList.replace(
          'animate__slideInUp', 'animate__slideOutLeft');
      inner.querySelector('.rate').classList.replace(
          'animate__slideInUp', 'animate__slideOutLeft');
    });
  }
}

function addClass(par) {
  var lis = SideNavbar.querySelectorAll('li');
  for (i = 0; i < lis.length; i++) {
    lis[i].classList[par]('show')
  }
}

async function getDataOfNowPlaying() {
  var response = await fetch(
      'https://api.themoviedb.org/3/movie/now_playing?api_key=feba6e1407c4bcd1f5fb887189f3422b');
  var Data = await response.json()
  return Data
}



async function displayMovie(fn) {
  var Data = await fn()
  Cards.innerHTML = '';
  for (i = 0; i < Data.results.length; i++) {
    var image = Data.results[i].poster_path ?
        `https://image.tmdb.org/t/p/original${Data.results[i].poster_path}` :
        './image/default-movie.jpg'
    var card = `<div class="col-md-6 col-lg-4">
                         <div class="inner overflow-hidden rounded-2 position-relative">
                             <div class="movieImage"><img src="${
        image}" class="w-100"
                                     alt=""></div>
                             <div class="layer">
                                 <h1 class="title animate__animated animate__slideOutLeft">${
        Data.results[i].title}</h1>
                                 <p class="decs animate__animated animate__slideOutLeft">${
        Data.results[i].overview}</p>
                                 <span class="date animate__animated animate__slideOutLeft">Release Date<span> :
                                         ${
        Data.results[i].release_date}</span></span>
                                 <div class="stars animate__animated animate__slideOutLeft">${
        generateStars(roundOne(Data.results[i].vote_average))}
                                 </div>
                                 <div class="rate animate__animated animate__slideOutLeft">${
        roundOne(Data.results[i].vote_average)}</div>
                             </div>
                         </div>
                     </div>`

    Cards.innerHTML += card;
  }
}

async function final() {
  await displayMovie(getDataOfNowPlaying);
  await addHoverEffects();
}

final();


// ! Events

Name.addEventListener('input', function() {
  Validite(RegexName, Name)
});
Email.addEventListener('input', function() {
  Validite(RegexEmail, Email)
});
Phone.addEventListener('input', function() {
  Validite(RegexPhone, Phone)
});
Age.addEventListener('input', function() {
  Validite(RegexAge, Age)
});
Password.addEventListener('input', function() {
  Validite(RegexPassword, Password)
});
Button.addEventListener(
    'mouseenter',
    function() {
      if (Button.classList.contains('btn-danger')) {
        if (!moved) {
          Button.style.marginLeft = '250px';
          moved = true;
        } else {
          Button.style.marginLeft = '0px';
          moved = false;
        }
      }
    }

);
Button.addEventListener('click', function(e) {
  if (Button.classList.contains('btn-danger')) {
    e.preventDefault();
    return;
  }
});
Password.addEventListener('focus', function() {
  Eye.style.top = '30px'
  Eye.style.opacity = '1'
})
Password.addEventListener('blur', function() {
  Eye.style.top = '100px'
  Eye.style.opacity = '0'
})
Eye.addEventListener('mousedown', function(e) {
  e.preventDefault();
});
Eye.addEventListener('click', function() {
  if (Password.type === 'password') {
    Password.type = 'text';
    seeIconn.classList.replace('fa-eye', 'fa-eye-slash')
  } else {
    Password.type = 'password';
    seeIconn.classList.replace('fa-eye-slash', 'fa-eye')
  }
});
Menu.addEventListener('click', function() {
  if (!moved) {
    Menu.querySelector('i').classList.replace('fa-align-justify', 'fa-xmark')
    Navbar.style.marginLeft = '250px';
    SideNavbar.style.marginLeft = '0px';
    addClass('add');
    moved = true;
  } else {
    Menu.querySelector('i').classList.replace('fa-xmark', 'fa-align-justify')
    Navbar.style.marginLeft = '0px';
    SideNavbar.style.marginLeft = '-250px';
    addClass('remove');
    moved = false;
  }
})

SideNavbar.querySelectorAll('li')[0].querySelector('a').addEventListener(
    'click', async function() {
      await displayMovie(getDataOfNowPlaying);
      await addHoverEffects();
    })

SideNavbar.querySelectorAll('li')[1].querySelector('a').addEventListener(
    'click', async function() {
      async function getDataOfPopular() {
        var response = await fetch(
            'https://api.themoviedb.org/3/movie/popular?api_key=feba6e1407c4bcd1f5fb887189f3422b');
        var Data = await response.json()
        return Data
      }
      await displayMovie(getDataOfPopular);
      await addHoverEffects();
    })

SideNavbar.querySelectorAll('li')[2].querySelector('a').addEventListener(
    'click', async function() {
      async function getDataOfTopRated() {
        var response = await fetch(
            'https://api.themoviedb.org/3/movie/top_rated?api_key=feba6e1407c4bcd1f5fb887189f3422b');
        var Data = await response.json()
        return Data
      }
      await displayMovie(getDataOfTopRated);
      await addHoverEffects();
    })


SideNavbar.querySelectorAll('li')[3].querySelector('a').addEventListener(
    'click', async function() {
      async function getDataOfTrending() {
        var response = await fetch(
            'https://api.themoviedb.org/3/trending/movie/day?api_key=feba6e1407c4bcd1f5fb887189f3422b');
        var Data = await response.json()
        return Data
      }
      await displayMovie(getDataOfTrending);
      await addHoverEffects();
    })

SideNavbar.querySelectorAll('li')[4].querySelector('a').addEventListener(
    'click', async function() {
      async function getDataOfUpcoming() {
        var response = await fetch(
            'https://api.themoviedb.org/3/movie/upcoming?api_key=feba6e1407c4bcd1f5fb887189f3422b');
        var Data = await response.json()
        return Data
      }
      await displayMovie(getDataOfUpcoming);
      await addHoverEffects();
    })

Search.addEventListener('input', async function() {
  if (Search.value.trim() === '') {
    await displayMovie(getDataOfNowPlaying);
    await addHoverEffects();
    return;
  }

  async function SearchMovies() {
    var response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=feba6e1407c4bcd1f5fb887189f3422b&query=${
            Search.value}`);
    var Data = await response.json()

    return Data
  }
  await displayMovie(SearchMovies);
  await addHoverEffects();
})