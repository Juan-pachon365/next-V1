interface Props {
  nombre: string;
}

export default function props({ nombre }: Props) {
  return(
    <div>
      {nombre}
    </div>
  )
}