!!! note "By the end of this lesson:"
    You will learn how to run an agent.

## Fetch your first agent

!!! example "Step 1"
    Fetch the `my_first_aea` agent and get into the agent's project folder:
    ``` bash
    aea fetch fetchai/hello_world:0.1.4
    cd hello_world
    ```

This agent simply prints `Hello World!` on the screen.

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
warning: [hello_world] Resource's connections list is empty! Instantiating 
AEA without connections...
    _     _____     _
   / \   | ____|   / \
  / _ \  |  _|    / _ \
 / ___ \ | |___  / ___ \
/_/   \_\|_____|/_/   \_\

v1.2.3

Starting AEA 'hello_world' in 'async' mode...
info: [hello_world] Start processing messages...
info: [hello_world] Hello World!
</pre>
</div>

## Stop the AEA

!!! example "Stop the agent:"
    Press `CTRL C`

Once you stop the agent, you should see it being interrupted and stopped.

## Delete the AEA

You can delete an AEA with the `delete` command from its parent directory.

!!! example "Delete the agent:"
    ``` bash
    aea delete my_first_aea
    ```
