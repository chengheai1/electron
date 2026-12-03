const { BrowserWindow } = require('electron')

const win = new BrowserWindow({
  width: 800,
  height: 600,
})
win.loadURL('https://www.baidu.com')

function Demo(): React.JSX.Element {
  return (
    <div>
      <h1>Hello Demo</h1>
    </div>
  )
}

export default Demo