import { computed, ref, watch } from 'vue'
import {
  DEMO_SCORES,
  DEMO_TR,
  calculateCourse,
  createCourse,
  emptyScores,
  type Course,
} from '@/lib/course'

const STORAGE_KEY = 'kkni_workspace'

interface Persisted {
  courses: Course[]
  activeId: string
}

function isCourse(value: unknown): value is Course {
  if (typeof value !== 'object' || value === null) return false
  const c = value as Partial<Course>
  return (
    typeof c.id === 'string' &&
    typeof c.name === 'string' &&
    typeof c.scores === 'object' &&
    c.scores !== null &&
    Array.isArray(c.tr)
  )
}

function load(): Persisted | null {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    if (typeof parsed !== 'object' || parsed === null) return null
    const { courses, activeId } = parsed as Partial<Persisted>
    if (!Array.isArray(courses) || !courses.every(isCourse) || courses.length === 0) return null
    const valid = courses.some((c) => c.id === activeId)
    return { courses, activeId: valid && activeId ? activeId : (courses[0] as Course).id }
  } catch {
    return null
  }
}

function freshState(): Persisted {
  const course = createCourse('Mata Kuliah 1')
  return { courses: [course], activeId: course.id }
}

const initial = load() ?? freshState()
const courses = ref<Course[]>(initial.courses)
const activeId = ref(initial.activeId)

watch(
  [courses, activeId],
  () =>
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ courses: courses.value, activeId: activeId.value }),
    ),
  { deep: true },
)

const activeCourse = computed(
  () => courses.value.find((c) => c.id === activeId.value) ?? (courses.value[0] as Course),
)
const calculation = computed(() => calculateCourse(activeCourse.value))

function addCourse() {
  const course = createCourse(`Mata Kuliah ${courses.value.length + 1}`)
  courses.value.push(course)
  activeId.value = course.id
}

function closeCourse(id: string) {
  const index = courses.value.findIndex((c) => c.id === id)
  if (index === -1) return
  courses.value.splice(index, 1)
  if (courses.value.length === 0) return addCourse()
  if (activeId.value === id) {
    activeId.value = (courses.value[Math.min(index, courses.value.length - 1)] as Course).id
  }
}

function addTr() {
  activeCourse.value.tr.push('')
}

function removeTr(index: number) {
  if (activeCourse.value.tr.length > 1) activeCourse.value.tr.splice(index, 1)
}

function fillDemo() {
  activeCourse.value.scores = { ...DEMO_SCORES }
  activeCourse.value.tr = [...DEMO_TR]
}

/** Clears every value but keeps the TR column count. */
function resetScores() {
  activeCourse.value.scores = emptyScores()
  activeCourse.value.tr = activeCourse.value.tr.map(() => '')
}

function clearSavedData() {
  const state = freshState()
  courses.value = state.courses
  activeId.value = state.activeId
  localStorage.removeItem(STORAGE_KEY)
}

export function useWorkspace() {
  return {
    courses,
    activeId,
    activeCourse,
    calculation,
    addCourse,
    closeCourse,
    addTr,
    removeTr,
    fillDemo,
    resetScores,
    clearSavedData,
  }
}
