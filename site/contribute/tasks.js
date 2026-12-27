// With no JavaScript, every example still links to GitHub.
(() => {
  const byId = id => document.getElementById(id)
  const groups = Array.from(document.querySelectorAll('[data-project]'))
  const controls = ['project', 'kind', 'level'].map(byId)
  const [project, kind, level] = controls
  const params = new URLSearchParams(location.search)
  let checked = 0
  let failed = false

  function render() {
    let count = 0
    for (const group of groups) {
      const match = !project.value || project.value === group.dataset.project
      let visible = 0
      for (const task of group.querySelectorAll('[data-issue]')) {
        const data = task.dataset
        task.hidden = !match || data.unavailable === 'yes' ||
          (kind.value !== '' && !data.kind.split(' ').includes(kind.value)) ||
          (level.value !== '' && level.value !== data.level)
        if (!task.hidden) visible++
      }
      group.hidden = visible === 0
      count += visible
    }
    const label = count ? count + (count === 1 ? ' task' : ' tasks') : 'No matches. Try resetting the filters.'
    const status = checked < groups.length ? 'Checking availability…' :
      failed ? 'Check availability on GitHub.' : 'Open and unassigned on GitHub.'
    byId('result').textContent = label + ' · ' + status
  }

  function change() {
    const url = new URL(location.href)
    for (const field of controls) {
      if (field.value) url.searchParams.set(field.id, field.value)
      else url.searchParams.delete(field.id)
    }
    history.replaceState(null, '', url)
    render()
  }
  for (const field of controls) {
    const value = params.get(field.id)
    if (Array.from(field.options).some(option => option.value === value)) field.value = value
    field.addEventListener('change', change)
  }
  byId('clear').addEventListener('click', () => {
    for (const field of controls) field.value = ''
    change()
    project.focus()
  })
  byId('filters').hidden = false
  render()

  async function check(group) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 8000)
    try {
      const url = 'https://api.github.com/repos/Bloodstride-Labs/' + group.dataset.project +
        '/issues?state=open&labels=good%20first%20issue&per_page=100'
      const response = await fetch(url, {
        signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer'
      })
      if (!response.ok) throw new Error('GitHub unavailable')
      const issues = await response.json()
      if (!Array.isArray(issues) || issues.length >= 100 ||
          !issues.every(i => Number.isInteger(i.number) && Array.isArray(i.assignees))) {
        throw new Error('Incomplete list')
      }
      const free = new Set(issues.filter(i => !i.pull_request && !i.assignees.length).map(i => i.number))
      for (const task of group.querySelectorAll('[data-issue]')) {
        if (!free.has(Number(task.dataset.issue))) task.dataset.unavailable = 'yes'
      }
    } catch {
      // Keep the curated links usable offline or if GitHub rate limits requests.
      failed = true
    } finally {
      clearTimeout(timer)
      checked++
      render()
    }
  }
  groups.forEach(check)
})()
