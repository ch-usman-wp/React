
import {Test} from './Test'
import {Count} from './Count' 
import { Form } from './Form'
import { WithoutUseMemo } from './WithoutUseMemo'
import { WithUseMemo } from './WithUseMemo'
import { Parent } from './Parent'
import { CallBackCounter } from './CallBackCounter'
import { UseLayoutEffectHook } from './UseLayoutEffectHook'
import {LayoutEffecExemple} from './LayoutEffecExemple'
import {AnimationLayoutEffect} from './AnimationLayoutEffect'
import {ChatLayoutEffect} from './ChatLayoutEffect'

export const App =() => {

  return (
    <>
    <h1>UseLayoutEffectHook</h1>
    <ChatLayoutEffect />
    {/* <AnimationLayoutEffect /> */}
    {/* <LayoutEffecExemple /> */}
    {/* <UseLayoutEffectHook /> */}
    <br />
    <hr />
    <h1>Call Back</h1>
    {/* <CallBackCounter /> */}
    <br />
    {/* <Parent /> */}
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

