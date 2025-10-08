async function fetchProfileData() {
    const url = 'https://raw.githubusercontent.com/KevinVSantos01/trilha-js-projeto-final/refs/heads/main/data/profile.json';
    const response = await fetch(url)
    const profileData = await response.json()
    return profileData
}
