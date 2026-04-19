Vagrant.configure("2") do |config|
  # Lightweight Ubuntu Image
  config.vm.box = "bento/ubuntu-24.04"

  # ==========================================
  # VM 1 : Minio + Grafana (Jaouad's PC)
  # ==========================================
  config.vm.define "minio-grafana" do |node|
    node.vm.hostname = "minio-grafana"
    
    # Public Network (Bridged to Wi-Fi) on the 192.168.11.x Subnet
    node.vm.network "public_network", ip: "192.168.11.210"
    
    node.vm.provider "vmware_desktop" do |v|
      v.cpus = 4
      v.gui = true
      v.memory = 4096
      v.vmx["displayname"] = "Minio-Grafana"
      
      # Fix for VMX overwrite warning
      v.vmx["ethernet0.pcislotnumber"] = "160"
      v.vmx["ethernet1.pcislotnumber"] = "224"
    end
  end

  # ==========================================
  # VM 2 : Frontend (Jaouad's PC)
  # ==========================================
  config.vm.define "frontend" do |node|
    node.vm.hostname = "frontend"
    
    # Public Network (Bridged to Wi-Fi) on the 192.168.11.x Subnet
    node.vm.network "public_network", ip: "192.168.11.211"
    
    node.vm.provider "vmware_desktop" do |v|
      v.cpus = 2
      v.gui = true
      v.memory = 2048
      v.vmx["displayname"] = "Frontend"
      
      # Fix for VMX overwrite warning
      v.vmx["ethernet0.pcislotnumber"] = "160"
      v.vmx["ethernet1.pcislotnumber"] = "224"
      
      # Use stable vmxnet3 adapters for Ubuntu 24
      v.vmx["ethernet0.virtualDev"] = "vmxnet3"
      v.vmx["ethernet1.virtualDev"] = "vmxnet3"
    end
  end
end