// Simple interactivity for static portfolio
document.addEventListener('DOMContentLoaded', function(){
	const form = document.getElementById('contactForm');
	if(form){
		form.addEventListener('submit', function(e){
			e.preventDefault();
			const name = form.querySelector('input[type="text"]').value.trim();
			const email = form.querySelector('input[type="email"]').value.trim();
			const message = form.querySelector('textarea').value.trim();
			if(!name || !email){
				alert('Please provide name and email.');
				return;
			}
			// For static demo we just show a confirmation
			alert('Thank you, ' + name + '! Your message was received (demo only).');
			form.reset();
		});
	}
});