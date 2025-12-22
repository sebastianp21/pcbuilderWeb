import time
import os
import json
from flask import Flask, jsonify, request
from sorting import insertionSort,quickSort

app = Flask(__name__)


#Shoping cart should maintain the chosen componenet and filter based on that and the filter and sorting should work based on that compatible 


#call for time
@app.route('/api/time')
def fet_current_time():
    return {'time': time.time()}

@app.route('/api/cpu')
def fet_cpus():
    cpus_list = []

    sort_key = request.args.get("sort")
    order = request.args.get("order", "asc")

    path_to_CPUs = r'./data/open-db/CPU/'

    if not os.path.exists(path_to_CPUs):
        return jsonify({"error":"CPU data folder not found"})

    for file_name in [file for file in os.listdir(path_to_CPUs) if file.endswith('.json')]:
        new_path = os.path.join(path_to_CPUs,file_name)

        with open(new_path,'r') as json_file:
            data = json.load(json_file)
            cpus_list.append(data)
    
    SORT_MAP = {
        "name": lambda cpu: cpu["metadata"]["name"],
        "cores": lambda cpu: cpu["cores"]["total"],
        "baseClock": lambda cpu: cpu["clocks"]["performance"]["base"] or 0,
        "boostClock": lambda cpu: cpu["clocks"]["performance"]["boost"] or 0,
        "microarch": lambda cpu: cpu["microarchitecture"] or "",
        "tdp": lambda cpu: cpu["tdp"] or  0
    }

    start,end = None,None

    if sort_key in SORT_MAP:
        start = time.perf_counter()
        cpus_list = quickSort(cpus_list, key=SORT_MAP[sort_key])

        if order == "desc":
            cpus_list.reverse()
        end = time.perf_counter()
    if end == None and start == None:
        end,start = 0,0
    elapsed_ms = (end - start) * 1000
    print(f"CPU sort by '{sort_key}' took {elapsed_ms:.2f} ms")

    return jsonify(cpus_list)


@app.route('/api/moth')
def fet_moth():
    moths_list = []

    sort_key = request.args.get("sort")
    order = request.args.get("order", "asc")

    path_to_MOTHs = r'./data/open-db/Motherboard/'

    if not os.path.exists(path_to_MOTHs):
        return jsonify({"error":"Motherboards data folder not found"})

    for file_name in [file for file in os.listdir(path_to_MOTHs) if file.endswith('.json')]:
        new_path = os.path.join(path_to_MOTHs,file_name)

        with open(new_path,'r') as json_file:
            data = json.load(json_file)
            moths_list.append(data)

    SORT_MAP = {
        "name": lambda m: m.get("metadata", {}).get("name", ""),

        "socket": lambda m: m.get("socket", ""),

        "memorySlots": lambda m: m.get("memory", {}).get("slots", 0),

        "memoryMax": lambda m: m.get("memory", {}).get("max", 0),

        "formFactor": lambda m: m.get("form_factor", "")
    }

    start,end = None,None

    if sort_key in SORT_MAP:
        start = time.perf_counter()
        moths_list = quickSort(moths_list, key=SORT_MAP[sort_key])

        if order == "desc":
            moths_list.reverse()
        end = time.perf_counter()
    if end == None and start == None:
        end,start = 0,0
    elapsed_ms = (end - start) * 1000
    print(f"Motherboard sort by '{sort_key}' took {elapsed_ms:.2f} ms")

    return jsonify(moths_list)

@app.route('/api/ram')
def fet_ram():
    rams_list = []

    sort_key = request.args.get("sort")
    order = request.args.get("order", "asc")

    path_to_RAMs = r'./data/open-db/RAM/'

    if not os.path.exists(path_to_RAMs):
        return jsonify({"error":"RAM data folder not found"})

    for file_name in [file for file in os.listdir(path_to_RAMs) if file.endswith('.json')]:
        new_path = os.path.join(path_to_RAMs,file_name)

        with open(new_path,'r') as json_file:
            data = json.load(json_file)
            rams_list.append(data)
    
    SORT_MAP = {
        "name": lambda ram: ram.get("metadata", {}).get("name", ""),

        ## speed 
        "ram_type": lambda ram: ram.get("ram_type", ""),
        "speed": lambda ram: ram.get("speed", ""),

        ## modules
        "modQuantity": lambda ram: ram.get("modules", {}).get("quantity", 0),
        "modCapacity": lambda ram: ram.get("modules", {}).get("capacity_gb", 0),

        #capacity
        "capacity": lambda ram: ( ram.get("modules", {}).get("quantity", 0) * ram.get("modules", {}).get("capacity_gb", 0)),

        #casLatency
        "casLatency": lambda ram: int(ram.get("cas_latency", "")or 0)
    }

    start,end = None,None

    if sort_key in SORT_MAP:
        start = time.perf_counter()
        rams_list = quickSort(rams_list, key=SORT_MAP[sort_key])

        if order == "desc":
            rams_list.reverse()
        end = time.perf_counter()
    if end == None and start == None:
        end,start = 0,0
    elapsed_ms = (end - start) * 1000
    print(f"RAMs sort by '{sort_key}' took {elapsed_ms:.2f} ms")


    return jsonify(rams_list)

@app.route('/api/stor')
def fet_stor():
    stors_list = []

    path_to_STORs = r'./data/open-db/Storage/'

    if not os.path.exists(path_to_STORs):
        return jsonify({"error":"Storage data folder not found"})

    for file_name in [file for file in os.listdir(path_to_STORs) if file.endswith('.json')]:
        new_path = os.path.join(path_to_STORs,file_name)

        with open(new_path,'r') as json_file:
            data = json.load(json_file)
            stors_list.append(data)
    return jsonify(stors_list)

if __name__ == "__main__":

    from flask_cors import CORS
    CORS(app)

    app.run(debug=True)