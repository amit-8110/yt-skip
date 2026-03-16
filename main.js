let center = document.getElementById("center")
let video = document.getElementsByTagName("video")
let div = document.createElement("div")
let p = document.createElement("p")


// styles
Object.assign(p.style, {
    fontSize: "18px",
    fontFamily: "monospace"
})

Object.assign(div.style, {
    marginLeft: '10px',
    backgroundColor: '#e7e7e7',
    padding: '6px 10px',
    borderRadius: '50px',
    cursor: 'pointer'
})

// content
p.innerText = 'skip >'

div.appendChild(p)

function main() {
    function addItem(v) {
        if (v.duration <= 120) {
            div.onclick = () => {
                v.currentTime = v.duration
                let skipCount = window.localStorage.getItem('total_skiped') || 0
                window.localStorage.setItem('total_skiped', parseInt(skipCount) + 1)
                center.removeChild(div)
            }

            center.appendChild(div)
        }
        else {
            center.removeChild(div)
        }
    }

    for (let i = 0; i < video.length; i++) {
        let v = video.item(i)

        if (v && v.baseURI.includes('watch')) {
            v.addEventListener('loadedmetadata', () => {
                addItem(v)
            })
        }
    }

}

main()

// chrome.runtime.onMessage.addListener((msg) => {
//     if (msg.action === true) {
//         main();
//     }

//     if (msg.action === false) {
//         div.remove()
//         p.remove()
//     }
// });