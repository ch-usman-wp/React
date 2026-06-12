
import {Test} from './Test'
import {Count} from './Count' 
import { Form } from './Form'
import { WithoutUseMemo } from './WithoutUseMemo'
import { WithUseMemo } from './WithUseMemo'
import { Parent } from './Parent'

export const App =() => {

  return (
    <>
    <Parent />
    {/* <WithoutUseMemo /> */}
    {/* <WithUseMemo /> */}
    <br />
    <br />
    <hr />
    <Form/>
    <hr />
      <Count />
      <Test />
    </>
  )
}

