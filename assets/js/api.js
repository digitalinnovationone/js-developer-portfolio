
async function fetchProfileData() {
    const url = 'https://raw.githubusercontent.com/JackCoder0/js-developer-portfolio-dio/refs/heads/main/data/profile.json';
    const response = await fetch(url)
    const profileData = await response.json()
    return profileData
}
