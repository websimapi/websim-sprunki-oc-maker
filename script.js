import confetti from 'canvas-confetti';

document.addEventListener('DOMContentLoaded', () => {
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
    const globalLoader = document.getElementById('sprunki-global-loader');

    const SPRUNKI_STYLE_PROMPT = "Stylized Sprunki character art asset, medium-small compact build, slim limbs, chibi proportions, smooth digital art, clean outlines, vibrant colors, expressive. Image MUST have a transparent background, showing only the described part.";

    let activeGenerations = 0;

    function showGlobalLoader() {
        activeGenerations++;
        if (globalLoader) globalLoader.style.display = 'flex';
    }

    function hideGlobalLoader() {
        activeGenerations--;
        if (activeGenerations <= 0) {
            if (globalLoader) globalLoader.style.display = 'none';
            activeGenerations = 0; 
        }
    }

    async function generateAndSetImage(elementId, prompt, options = {}) {
        const imgElement = document.getElementById(elementId);
        if (!imgElement) {
            console.error(`Element ${elementId} not found.`);
            return;
        }

        showGlobalLoader();
        // Make element semi-transparent to indicate it's loading, but ensure it's visible if it wasn't
        imgElement.style.display = 'block'; 
        imgElement.style.opacity = '0.5';


        try {
            console.log(`Generating image for ${elementId} with prompt: "${prompt}"`);
            const generationParams = {
                prompt: prompt,
                transparent: true,
                aspect_ratio: options.aspect_ratio || "1:1",
                ...(options.width && options.height && { width: options.width, height: options.height })
            };
            const result = await websim.imageGen(generationParams);

            if (result && result.url) {
                imgElement.src = result.url;
                imgElement.alt = prompt.substring(0,50) + "..."; // Set alt text from prompt
            } else {
                console.error(`Image generation failed for ${elementId}: No URL in result`, result);
                imgElement.src = ""; 
                imgElement.alt = `Error generating ${elementId.replace('-img', '')}`;
            }
        } catch (error) {
            console.error(`Error generating image for ${elementId}:`, error);
            imgElement.src = "";
            imgElement.alt = `Error generating ${elementId.replace('-img', '')}`;
        } finally {
            imgElement.style.opacity = '1';
            hideGlobalLoader();
        }
    }

    function updateSprunkiVisuals() {
        const skinColor = skinColorInput.value;
        const selectedBodyShape = bodyShapeSelect.value;
        let bodyShapeDesc = "average build";
        if (selectedBodyShape === 'round') bodyShapeDesc = "round and chubby build";
        if (selectedBodyShape === 'tall') bodyShapeDesc = "tall and slim build";

        // Body
        const bodyPrompt = `${SPRUNKI_STYLE_PROMPT} Sprunki body, ${bodyShapeDesc}, skin color ${skinColor}. Front view.`;
        generateAndSetImage('sprunki-body-img', bodyPrompt);

        // Head
        const headPrompt = `${SPRUNKI_STYLE_PROMPT} Sprunki head shape, skin color ${skinColor}. No facial features, just the basic head. Front view.`;
        generateAndSetImage('sprunki-head-img', headPrompt);

        // Hair
        const hairStyle = hairstyleSelect.value;
        const hairImg = document.getElementById('sprunki-hair-img');
        if (hairStyle !== 'none') {
            const hairColor = hairColorInput.value;
            const hairPrompt = `${SPRUNKI_STYLE_PROMPT} Sprunki ${hairStyle} hairstyle, color ${hairColor}. Designed to fit a chibi head. Front view.`;
            generateAndSetImage('sprunki-hair-img', hairPrompt);
        } else {
            hairImg.style.display = 'none';
            hairImg.src = "";
        }
        
        // Eyes
        const eyeColor = eyeColorInput.value;
        const expression = facialExpressionSelect.value;
        let eyePrompt = `${SPRUNKI_STYLE_PROMPT} Pair of Sprunki cartoon eyes, ${expression} expression, iris color ${eyeColor}. Front view.`;
        if (glowingEyesCheckbox.checked) {
            eyePrompt += " Eyes should have a visible glowing effect.";
        }
        generateAndSetImage('sprunki-eyes-img', eyePrompt);

        // Mouth
        const mouthPrompt = `${SPRUNKI_STYLE_PROMPT} Sprunki cartoon mouth, ${expression} expression. Front view.`;
        generateAndSetImage('sprunki-mouth-img', mouthPrompt);

        // Clothing
        const clothingType = clothingSelect.value;
        const clothingImg = document.getElementById('sprunki-clothing-img');
        if (clothingType !== 'none') {
            const clothingColorVal = clothingColorInput.value;
            const clothingPrompt = `${SPRUNKI_STYLE_PROMPT} Sprunki ${clothingType} clothing item, color ${clothingColorVal}. Designed for a chibi body. Front view.`;
            generateAndSetImage('sprunki-clothing-img', clothingPrompt);
        } else {
            clothingImg.style.display = 'none';
            clothingImg.src = "";
        }

        // Accessories
        const accessoryType = accessoriesSelect.value;
        const accessoryImg = document.getElementById('sprunki-accessory-img');
        if (accessoryType !== 'none') {
            const accessoryColorVal = accessoryColorInput.value;
            let accessoryPrompt = `${SPRUNKI_STYLE_PROMPT} Sprunki ${accessoryType} accessory, color ${accessoryColorVal}. Front view.`;
            if (accessoryType === 'glasses') {
                 accessoryPrompt += ` Designed to fit over eyes on a chibi face.`;
            } else if (accessoryType === 'hat') {
                accessoryPrompt += ` Designed to sit on top of a chibi head.`;
            }
            generateAndSetImage('sprunki-accessory-img', accessoryPrompt, { aspect_ratio: accessoryType === 'glasses' ? '16:9' : '1:1' });
        } else {
            accessoryImg.style.display = 'none';
            accessoryImg.src = "";
        }

        // Wings
        const wingsImg = document.getElementById('sprunki-wings-img');
        if (wingsCheckbox.checked) {
            const wingsPrompt = `${SPRUNKI_STYLE_PROMPT} Pair of symmetrical, stylish Sprunki character wings. Can be feathered, draconic, or insectoid. Spread open. Back view or side view suitable for attaching to back.`;
            generateAndSetImage('sprunki-wings-img', wingsPrompt, { aspect_ratio: '16:9' });
        } else {
            wingsImg.style.display = 'none';
            wingsImg.src = "";
        }

        // Tattoos
        const tattoosImg = document.getElementById('sprunki-tattoos-img');
        if (tattoosCheckbox.checked) {
            const tattooPrompt = `${SPRUNKI_STYLE_PROMPT} Small, simple tattoo design (e.g., star, swirl, simple symbol). Suitable for placing on a character's arm or shoulder.`;
            generateAndSetImage('sprunki-tattoos-img', tattooPrompt, { aspect_ratio: '1:1' });
        } else {
            tattoosImg.style.display = 'none';
            tattoosImg.src = "";
        }
    }

    // Event Listeners
    const controls = [
        bodyShapeSelect, skinColorInput, hairstyleSelect, hairColorInput, eyeColorInput,
        facialExpressionSelect, clothingSelect, clothingColorInput,
        accessoriesSelect, accessoryColorInput, glowingEyesCheckbox, wingsCheckbox, tattoosCheckbox
    ];

    controls.forEach(control => {
        control.addEventListener('input', updateSprunkiVisuals); 
        control.addEventListener('change', updateSprunkiVisuals);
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
    updateSprunkiVisuals();
});