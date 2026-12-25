document.querySelectorAll('.project').forEach(card => {
  card.onclick = () => {
    const url = card.dataset.url;
    if (!url) { alert('This project is coming soon.'); return; }
    let embed = url;
    if (url.includes('drive.google.com')) {
      embed = url.replace('/view?usp=drive_link','/preview').replace('/view?usp=sharing','/preview');
    }
    if (url.includes('youtube.com/watch?v=')) {
      embed = 'https://www.youtube.com/embed/' + url.split('v=')[1].split('&')[0];
    }
    document.getElementById('player').src = embed;
    document.getElementById('modal').style.display = 'flex';
  };
});

document.getElementById('closeBtn').onclick = () => {
  document.getElementById('modal').style.display = 'none';
  document.getElementById('player').src = '';
};
