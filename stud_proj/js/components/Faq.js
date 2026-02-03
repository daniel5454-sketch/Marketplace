export function faqAccordion() {
    const buttons = document.querySelectorAll('.accordion__btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const isActive = this.classList.contains('accordion__btn--active');
            const content = this.nextElementSibling;
            
            document.querySelectorAll('.accordion__btn--active').forEach(activeBtn => {
                if (activeBtn !== this) {
                    const activeContent = activeBtn.nextElementSibling;
                    activeBtn.classList.remove('accordion__btn--active');
                    activeContent.style.display = 'none';
                }
            });
            
            if (!isActive) {
                this.classList.add('accordion__btn--active');
                content.style.display = 'block';
            } else {
                this.classList.remove('accordion__btn--active');
                content.style.display = 'none';
            }
        });
    });
}