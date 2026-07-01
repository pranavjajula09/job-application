document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('applicationForm');
    const submitBtn = document.getElementById('submitBtn');
    const successModal = document.getElementById('successModal');
    
    // Form fields
    const fields = {
        fullName: {
            input: document.getElementById('fullName'),
            group: document.getElementById('nameGroup'),
            validate: (val) => val.trim().length > 0
        },
        email: {
            input: document.getElementById('email'),
            group: document.getElementById('emailGroup'),
            validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
        },
        phone: {
            input: document.getElementById('phone'),
            group: document.getElementById('phoneGroup'),
            validate: (val) => /^\d+$/.test(val.replace(/\s/g, '')) && val.length >= 7
        },
        message: {
            input: document.getElementById('message'),
            group: document.getElementById('messageGroup'),
            validate: (val) => val.trim().length > 10
        }
    };

    // Real-time validation
    Object.keys(fields).forEach(key => {
        const field = fields[key];
        field.input.addEventListener('input', () => {
            if (field.validate(field.input.value)) {
                field.group.classList.remove('error');
            }
        });
    });

    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        let isValid = true;

        // Final validation check
        Object.keys(fields).forEach(key => {
            const field = fields[key];
            if (!field.validate(field.input.value)) {
                field.group.classList.add('error');
                isValid = false;
            } else {
                field.group.classList.remove('error');
            }
        });

        if (isValid) {
            // Show loading state
            submitBtn.classList.add('btn-loading');
            submitBtn.disabled = true;

            // Simulate API call
            try {
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Success!
                successModal.classList.add('active');
                form.reset();
            } catch (error) {
                console.error('Submission failed', error);
                alert('Something went wrong. Please try again.');
            } finally {
                submitBtn.classList.remove('btn-loading');
                submitBtn.disabled = false;
            }
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.form-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
});

// Modal control
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Global modal background close
window.onclick = function(event) {
    const modal = document.getElementById('successModal');
    if (event.target == modal) {
        closeModal();
    }
}
