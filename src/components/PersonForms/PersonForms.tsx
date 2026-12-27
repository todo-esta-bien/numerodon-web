import DateModal from 'src/components/DateModal/DateModal'
import NameModal from 'src/components/NameModal/NameModal'
import { type UrlParams, type UserData } from 'src/hooks/useUrlParams'

interface IPersonForms {
  urlParams: UrlParams
  setUrlParams: React.Dispatch<React.SetStateAction<UrlParams>>
}

type InputElement = {
  label: string
  placeholder: string
  inputName: keyof UserData
}

const inputElements: InputElement[] = [
  {
    label: 'Nombre(s)',
    placeholder: 'Leticia Verónica',
    inputName: 'firstNames',
  },
  {
    label: 'Apellidos Paternos',
    placeholder: 'Neri',
    inputName: 'fatherLastNames',
  },
  {
    label: 'Apellidos Maternos',
    placeholder: 'Guzmán',
    inputName: 'motherLastNames',
  },
]

// The two modals that edit the person's name and birthday
const PersonForms = ({ urlParams, setUrlParams }: IPersonForms) => {
  const { firstNames, fatherLastNames, motherLastNames } = urlParams

  const onDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // The field is empty while the date is being cleared or is not complete yet
    if (!e.target.value) return
    const birthday = new Date(e.target.value).toISOString().split('T')[0]
    setUrlParams((prevState) => ({ ...prevState, birthday }))
  }

  const onNameChange = (e: React.ChangeEvent<HTMLInputElement>, inputName: keyof UserData) => {
    const { value } = e.target
    setUrlParams((prevState) => ({ ...prevState, [inputName]: value }))
  }

  return (
    <>
      <DateModal>
        <div className="form-control my-1 md:mx-1">
          <label className="block md:input-group">
            <span className="hidden md:label-text">Fecha</span>
            <input
              className="input input-bordered"
              type="date"
              defaultValue={urlParams.birthday}
              onChange={onDateChange}
              name="birthday"
            />
          </label>
        </div>
      </DateModal>
      <NameModal firstNames={firstNames} fatherLastNames={fatherLastNames} motherLastNames={motherLastNames}>
        {inputElements.map((element) => (
          <div className="form-control my-1 md:mx-1" key={element.inputName}>
            <label className="label md:hidden">
              <span className="label-text">{element.label}</span>
            </label>
            <label className="block md:input-group">
              <span className="hidden md:label-text">{element.label}</span>
              <input
                className="input input-bordered"
                type="text"
                value={urlParams[element.inputName]}
                onChange={(e) => onNameChange(e, element.inputName)}
                name={element.inputName}
                placeholder={element.placeholder}
              />
            </label>
          </div>
        ))}
      </NameModal>
    </>
  )
}

export default PersonForms
