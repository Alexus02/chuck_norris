const loadJoke = async () => {
    try{
        const response = await fetch('https://api.chucknorris.io/jokes/random',
            {
                headers: {
                    'Accept': 'application/json'
                }
            }
        );
const data = await response.json();
document.querySelector('.joke').innerHTML = data.value;
    }
    catch(error){
        console.log(error);
    }
};

document.getElementsByTagName('button')[0].addEventListener('click', loadJoke);
