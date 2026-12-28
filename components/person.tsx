type Props = { name: string; role?: string; image?: string; /** Show the first letter of the name when there is no photo */ initial?: boolean }

/** Photo, name and role under a quote. */
export default function Person({ name, role, image, initial }: Props) {
  const picture = Boolean(image || initial)
  return (
    <figcaption className={picture ? "person" : "mt-4 text-sm"}>
      {image ? <img src={image} alt="" width={48} height={48} loading="lazy" /> : initial && <i aria-hidden="true">{name[0].toUpperCase()}</i>}
      <span><b>{name}</b>{!picture && role && ", "}{role}</span>
    </figcaption>
  )
}
