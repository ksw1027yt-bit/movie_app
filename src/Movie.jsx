/**
 * @param {{ id: number, year: string, title: string, summary: string, poster: string }} props
 */

function Movie(props) {
    return <h1>{props.title}</h1>
}

export default Movie
