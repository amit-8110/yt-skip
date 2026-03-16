
const video = document.getElementsByTagName("video")[0]
const ads = document.getElementsByClassName('video-ads ytp-ad-module')[0]; // video-ads ytp-ad-module


const checkAds = () => {
    if (ads.children.length == 0) return

    video.currentTime = video.duration
    let skipCount = window.localStorage.getItem('total_skiped') || 0
    window.localStorage.setItem('total_skiped', parseInt(skipCount) + 1)

}

const timer = setInterval(checkAds, 1000)
