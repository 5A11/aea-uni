!!! note "By the end of this lesson:"
    You will learn how to run an agent.

## Fetch your first agent

!!! example "Step 1"
    Fetch the `my_first_aea` agent and get into the agent's project folder:
    ``` bash
    aea fetch fetchai/my_first_aea:0.28.1
    cd my_first_aea
    ```

This agent simply echoes `Echo Behaviour: act method called.` on the display.

## Install AEA dependencies

You need to install an agent's dependencies before running it. 

!!! example "Step 2"
    Install the agent's dependencies:
    ``` bash
    aea install
    ```

## Create and add a private key

All AEAs need a private key to run.

!!! example "Step 3"
    Generate and add a private key to the agent:
    ``` bash
    aea generate-key fetchai --add-key
    ```

## Run the AEA

!!! example "Step 4"
    Run the agent:
    ``` bash
    aea run
    ```

<div id="termynal1" data-termynal data-ty-typeDelay="100" data-ty-lineDelay="1000">
<span data-ty="input" data-ty-prompt="$" data-ty-delay="800">aea run</span>
<pre data-ty>
    _     _____     _
   / \   | ____|   / \
  / _ \  |  _|    / _ \
 / ___ \ | |___  / ___ \
/_/   \_\|_____|/_/   \_\

v1.2.2

Starting AEA 'my_first_aea' in 'async' mode ...
info: Echo Handler: setup method called.
info: Echo Behaviour: setup method called.
info: [my_first_aea]: Start processing messages...
info: Echo Behaviour: act method called.
</pre>
<span data-ty>info: Echo Behaviour: act method called.</span>
<span data-ty>info: Echo Behaviour: act method called.</span>
<span data-ty>info: Echo Behaviour: act method called.</span>
</div>

## Stop the AEA

!!! example "Stop the agent:"
    Press `CTRL C`

Once you stop the agent, you should see it being interrupted and teared down:

<div id="termynal2" data-termynal data-ty-typeDelay="100" data-ty-lineDelay="1000">
<span data-ty>info: Echo Behaviour: act method called.</span>
<span data-ty>info: Echo Behaviour: act method called.</span>
<pre data-ty>
^C my_first_aea interrupted!
my_first_aea stopping ...
info: Echo Handler: teardown method called.
info: Echo Behaviour: teardown method called.
</pre>
</div>

## Delete the AEA

You can delete an AEA with the `delete` command from its parent directory.

!!! example "Delete the agent:"
    ``` bash
    aea delete my_first_aea
    ```
