import confetti from 'canvas-confetti';

document.addEventListener('DOMContentLoaded', () => {
    // Character Parts
    const body = document.getElementById('sprunki-body');
    const head = document.getElementById('sprunki-head');
    const hair = document.getElementById('sprunki-hair');
    const leftEye = document.getElementById('left-eye');
    const rightEye = document.getElementById('right-eye');
    const mouth = document.getElementById('sprunki-mouth');
    const clothing = document.getElementById('sprunki-clothing');
    const accessoryElement = document.getElementById('sprunki-accessory'); // Renamed to avoid conflict
    const wings = document.getElementById('sprunki-wings');
    const tattoos = document.getElementById('sprunki-tattoos');

    // Controls
    const bodyShapeSelect = document.getElementById('body-shape');
    const skinColorInput = document.getElementById('skin-color');
    const hairstyleSelect = document.getElementById('hairstyle');
    const hairColorInput = document.getElementById('hair-color');
    const facialExpressionSelect = document.getElementById('facial-expression');
    const eyeColorInput = document.getElementById('eye-color');
    const clothingSelect = document.getElementById('clothing');
    const clothingColorInput = document.getElementById('clothing-color');
    const accessoriesSelect = document.getElementById('accessories');
    const accessoryColorInput = document.getElementById('accessory-color');
    const glowingEyesCheckbox = document.getElementById('glowing-eyes');
    const wingsCheckbox = document.getElementById('wings');
    const tattoosCheckbox = document.getElementById('tattoos');

    const celebrateButton = document.getElementById('celebrate-button');

    function updateCharacterPreview() {
        // Skin Color
        const skinColor = skinColorInput.value;
        body.style.backgroundColor = skinColor;
        head.style.backgroundColor = skinColor;

        // Body Shape
        const selectedBodyShape = bodyShapeSelect.value;
        const headElement = head; // Use a different name if 'head' is a global var in some env
        switch (selectedBodyShape) {
            case 'average':
                body.style.width = '100px';
                body.style.height = '150px';
                body.style.borderRadius = '50px 50px 10px 10px';
                headElement.style.bottom = '130px';
                break;
            case 'round':
                body.style.width = '120px';
                body.style.height = '120px';
                body.style.borderRadius = '60px'; // More round
                headElement.style.bottom = '100px';
                break;
            case 'tall':
                body.style.width = '90px';
                body.style.height = '180px';
                body.style.borderRadius = '40px 40px 10px 10px';
                headElement.style.bottom = '160px';
                break;
        }

        // Hair
        const selectedHairstyle = hairstyleSelect.value;
        const hairColor = hairColorInput.value;
        hair.style.backgroundColor = hairColor;
        hair.style.clipPath = 'none'; // Reset clip-path
        switch (selectedHairstyle) {
            case 'short':
                hair.style.display = 'block';
                hair.style.width = '90px';
                hair.style.height = '50px';
                hair.style.borderRadius = '40px 40px 0 0';
                hair.style.top = '-20px';
                break;
            case 'long':
                hair.style.display = 'block';
                hair.style.width = '100px';
                hair.style.height = '100px';
                hair.style.borderRadius = '50px 50px 10px 10px';
                hair.style.top = '-20px';
                break;
            case 'spiky':
                hair.style.display = 'block';
                hair.style.width = '100px';
                hair.style.height = '60px';
                hair.style.borderRadius = '0px'; 
                hair.style.clipPath = 'polygon(0% 100%, 10% 40%, 20% 100%, 30% 40%, 40% 100%, 50% 0%, 60% 100%, 70% 40%, 80% 100%, 90% 40%, 100% 100%)';
                hair.style.top = '-10px';
                break;
            case 'none':
                hair.style.display = 'none';
                break;
        }
        
        // Eyes
        const eyeColor = eyeColorInput.value;
        leftEye.style.backgroundColor = eyeColor;
        rightEye.style.backgroundColor = eyeColor;

        if (glowingEyesCheckbox.checked) {
            leftEye.classList.add('glowing');
            rightEye.classList.add('glowing');
            const glowColor = eyeColor === '#000000' ? '#FFFF00' : eyeColor; // Yellow glow for black eyes
            leftEye.style.boxShadow = `0 0 15px 5px ${glowColor}, 0 0 5px 2px ${glowColor} inset`;
            rightEye.style.boxShadow = `0 0 15px 5px ${glowColor}, 0 0 5px 2px ${glowColor} inset`;
        } else {
            leftEye.classList.remove('glowing');
            rightEye.classList.remove('glowing');
            leftEye.style.boxShadow = 'none';
            rightEye.style.boxShadow = 'none';
        }

        // Facial Expression (Mouth)
        const selectedExpression = facialExpressionSelect.value;
        mouth.style.transform = 'translateX(-50%)'; 
        switch (selectedExpression) {
            case 'smile':
                mouth.style.width = '30px';
                mouth.style.height = '15px';
                mouth.style.borderRadius = '0 0 15px 15px';
                mouth.style.backgroundColor = '#000';
                break;
            case 'neutral':
                mouth.style.width = '30px';
                mouth.style.height = '5px';
                mouth.style.borderRadius = '2px';
                mouth.style.backgroundColor = '#000';
                break;
            case 'surprised':
                mouth.style.width = '20px';
                mouth.style.height = '20px';
                mouth.style.borderRadius = '50%';
                mouth.style.backgroundColor = '#000';
                break;
            case 'angry':
                mouth.style.width = '30px';
                mouth.style.height = '10px'; // Height of the frown arc
                mouth.style.borderRadius = '15px 15px 0 0'; // Frown
                mouth.style.backgroundColor = '#000'; // Color of the mouth
                mouth.style.borderBottom = 'none'; // Ensure no conflicting borders
                break;
        }

        // Clothing
        const selectedClothing = clothingSelect.value;
        const clothingColor = clothingColorInput.value;
        clothing.style.backgroundColor = clothingColor;
        switch (selectedClothing) {
            case 'shirt':
                clothing.style.display = 'block';
                clothing.style.width = '100px';
                clothing.style.height = '100px'; 
                clothing.style.borderRadius = '40px 40px 0 0';
                clothing.style.bottom = '0';
                break;
            case 'dress':
                clothing.style.display = 'block';
                clothing.style.width = '110px';
                clothing.style.height = '130px'; 
                clothing.style.borderRadius = '50px 50px 10px 10px';
                clothing.style.bottom = '0';
                break;
            case 'none':
                clothing.style.display = 'none';
                break;
        }

        // Accessories
        const selectedAccessory = accessoriesSelect.value;
        const currentAccessoryColor = accessoryColorInput.value;
        accessoryElement.style.backgroundColor = currentAccessoryColor; 
        accessoryElement.style.display = 'block'; 
        accessoryElement.style.transform = 'translateX(-50%)';
        accessoryElement.style.border = 'none'; // Reset border

        switch (selectedAccessory) {
            case 'none':
                accessoryElement.style.display = 'none';
                break;
            case 'hat':
                accessoryElement.style.width = '70px';
                accessoryElement.style.height = '30px';
                accessoryElement.style.borderRadius = '20px 20px 5px 5px';
                accessoryElement.style.top = '-40px'; 
                accessoryElement.style.left = '50%';
                accessoryElement.style.zIndex = '4'; 
                break;
            case 'glasses':
                accessoryElement.style.width = '70px'; 
                accessoryElement.style.height = '20px'; 
                accessoryElement.style.borderRadius = '10px'; 
                accessoryElement.style.border = `3px solid ${currentAccessoryColor}`;
                accessoryElement.style.backgroundColor = 'transparent'; 
                accessoryElement.style.top = '22px'; // Position on face over eyes
                accessoryElement.style.left = '50%';
                accessoryElement.style.zIndex = '6'; 
                break;
        }


        // Special Features
        wings.style.display = wingsCheckbox.checked ? 'block' : 'none';
        tattoos.style.display = tattoosCheckbox.checked ? 'block' : 'none';
        if (tattoosCheckbox.checked) {
            tattoos.style.width = '10px';
            tattoos.style.height = '10px';
            tattoos.style.backgroundColor = 'black';
            tattoos.style.borderRadius = '50%';
            tattoos.style.top = '100px'; 
            tattoos.style.left = 'calc(50% + 30px)'; // Right arm-ish
            tattoos.style.zIndex = '1'; // On skin, potentially under clothes
        }
    }

    // Event Listeners
    const controls = [
        bodyShapeSelect, skinColorInput, hairstyleSelect, hairColorInput, eyeColorInput,
        facialExpressionSelect, clothingSelect, clothingColorInput,
        accessoriesSelect, accessoryColorInput, glowingEyesCheckbox, wingsCheckbox, tattoosCheckbox
    ];

    controls.forEach(control => {
        control.addEventListener('input', updateCharacterPreview); // Covers color pickers and text inputs if any
        control.addEventListener('change', updateCharacterPreview); // Covers select and checkboxes
    });

    celebrateButton.addEventListener('click', () => {
        const rect = celebrateButton.getBoundingClientRect();
        const x = (rect.left + rect.right) / 2 / window.innerWidth;
        const y = (rect.top + rect.bottom) / 2 / window.innerHeight;

        confetti({
            particleCount: 150,
            spread: 90,
            origin: { x: x, y: y }
        });
    });

    // Initial character render
    updateCharacterPreview();
});

