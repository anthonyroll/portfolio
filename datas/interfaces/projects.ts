export default interface Project {
    stage: number
    id: number
    title: string
    description: string
    image: string
    tags: string[]
    liveUrl?: string
    githubUrl: string
    status?: "inProgress"
}