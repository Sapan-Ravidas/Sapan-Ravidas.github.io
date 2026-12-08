document.querySelectorAll('.project-preview').forEach((preview) => {
    const repository = preview.dataset.repository;
    const imagePath = preview.dataset.image;

    if (imagePath) {
        const image = document.createElement('img');
        image.src = imagePath;
        image.alt = `${repository} project preview`;
        image.loading = 'lazy';
        image.addEventListener('error', () => showRepositoryPreview(preview, repository), { once: true });
        preview.append(image);
    } else {
        showRepositoryPreview(preview, repository);
    }
});

function showRepositoryPreview(preview, repository) {
    const [owner, ...projectParts] = (repository || 'GitHub project').split('/');
    const project = projectParts.join('/') || 'Project';
    const ownerLabel = document.createElement('span');
    const projectLabel = document.createElement('strong');
    const githubMark = document.createElement('img');

    preview.replaceChildren();
    preview.classList.add('project-preview-fallback');
    ownerLabel.className = 'project-preview-owner';
    ownerLabel.textContent = `${owner}/`;
    projectLabel.className = 'project-preview-name';
    projectLabel.textContent = project;
    githubMark.src = 'images/github-brands.svg';
    githubMark.alt = '';
    githubMark.className = 'project-preview-mark';
    preview.append(ownerLabel, projectLabel, githubMark);
}
